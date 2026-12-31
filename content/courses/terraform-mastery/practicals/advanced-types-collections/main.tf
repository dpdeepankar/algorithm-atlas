terraform {
  required_version = ">= 1.5.0"
}

variable "services" {
  description = "Services keyed by immutable platform identity."
  type = map(object({
    image       = string
    cpu         = number
    memory      = string
    enabled     = optional(bool, true)
    common_tags = optional(map(string), {})
  }))

  validation {
    condition     = length(var.services) > 0
    error_message = "Declare at least one service."
  }

  validation {
    condition = alltrue([
      for service in values(var.services) :
      service.cpu > 0 && contains(["0.5Gi", "1Gi", "2Gi"], service.memory)
    ])
    error_message = "CPU must be positive and memory must be one of 0.5Gi, 1Gi or 2Gi."
  }
}

variable "platform_tags" {
  type    = map(string)
  default = { owner = "platform", managed_by = "terraform" }
}

variable "environment" {
  type    = string
  default = "dev"
}

locals {
  enabled_services = {
    for key, service in var.services : key => service
    if service.enabled
  }

  service_contracts = {
    for key, service in local.enabled_services : key => {
      image  = service.image
      cpu    = service.cpu
      memory = service.memory
      tags = merge(
        var.platform_tags,
        service.common_tags,
        { environment = var.environment, service_key = key }
      )
    }
  }

  service_names = [for key in keys(local.service_contracts) : key]
  service_images = {
    for key, contract in local.service_contracts : key => contract.image
  }

  nested_subnet_groups = [
    [{ name = "app-a", cidr = "10.20.1.0/24" }],
    [{ name = "app-b", cidr = "10.20.2.0/24" }]
  ]
  flat_subnets = flatten(local.nested_subnet_groups)
  subnet_by_name = {
    for subnet in local.flat_subnets : subnet.name => subnet
  }
}

resource "terraform_data" "service_contract" {
  for_each = local.service_contracts
  input    = each.value
}

output "service_contracts" {
  value = local.service_contracts
}

output "service_names" {
  value = local.service_names
}

output "service_images" {
  value = local.service_images
}

output "subnet_by_name" {
  value = local.subnet_by_name
}
