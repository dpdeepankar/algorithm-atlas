terraform {
  required_version = ">= 1.5.0"
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 4.0"
    }
  }
}

provider "azurerm" {
  features {}
  subscription_id = "00000000-0000-0000-0000-000000000000"
}

variable "name" {
  type    = string
  default = "nsg-dynamic-lab"
}
variable "location" {
  type    = string
  default = "East US"
}
variable "resource_group_name" {
  type    = string
  default = "rg-terraform-dynamic-lab"
}
variable "tags" {
  type    = map(string)
  default = { purpose = "terraform-dynamic-block-lab" }
}
variable "security_rules" {
  type = map(object({
    priority                   = number
    direction                  = string
    access                     = string
    protocol                   = string
    source_address_prefix      = string
    destination_address_prefix = string
    destination_port_ranges    = optional(set(string), [])
  }))
  default = {
    allow_https = {
      priority = 110
      direction = "Inbound"
      access = "Allow"
      protocol = "Tcp"
      source_address_prefix = "10.10.0.0/16"
      destination_address_prefix = "*"
      destination_port_ranges = ["443"]
    }
  }
  validation {
    condition = alltrue([
      for rule in values(var.security_rules) :
      rule.priority >= 100 && rule.priority <= 4096 &&
      contains(["Inbound", "Outbound"], rule.direction) &&
      contains(["Allow", "Deny"], rule.access) &&
      contains(["Tcp", "Udp", "Icmp", "*"], rule.protocol)
    ])
    error_message = "Invalid priority, direction, access or protocol."
  }
  validation {
    condition = length(distinct([for rule in values(var.security_rules) : rule.priority])) == length(var.security_rules)
    error_message = "Every security rule must have a unique priority."
  }
}

resource "azurerm_network_security_group" "this" {
  name                = var.name
  location            = var.location
  resource_group_name = var.resource_group_name

  dynamic "security_rule" {
    for_each = var.security_rules
    iterator = rule
    content {
      name                       = rule.key
      priority                   = rule.value.priority
      direction                  = rule.value.direction
      access                     = rule.value.access
      protocol                   = rule.value.protocol
      source_address_prefix      = rule.value.source_address_prefix
      destination_address_prefix = rule.value.destination_address_prefix
      destination_port_ranges    = length(rule.value.destination_port_ranges) == 0 ? null : tolist(rule.value.destination_port_ranges)
    }
  }
  tags = var.tags
}

output "rendered_rule_priorities" {
  value = { for name, rule in var.security_rules : name => rule.priority }
}
