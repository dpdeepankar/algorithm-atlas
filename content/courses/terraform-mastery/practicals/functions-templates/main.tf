terraform {
  required_version = ">= 1.5.0"
}

variable "environment" {
  type = string
  validation {
    condition     = contains(["dev", "uat", "prod"], lower(trimspace(var.environment)))
    error_message = "Environment must be dev, uat or prod."
  }
}

variable "application_name" {
  type = string
}

variable "replicas" {
  type    = number
  default = 2
  validation {
    condition     = var.replicas >= 1 && var.replicas <= 10
    error_message = "Replicas must be between 1 and 10."
  }
}

variable "enabled_features" {
  type    = set(string)
  default = ["metrics", "health"]
}

variable "organisation_tags" {
  type    = map(string)
  default = { owner = "platform", managed_by = "terraform" }
}

variable "application_tags" {
  type    = map(string)
  default = {}
}

locals {
  normalised_environment = lower(trimspace(var.environment))
  normalised_name        = lower(replace(trimspace(var.application_name), " ", "-"))
  base_tags              = merge(var.organisation_tags, var.application_tags)
  effective_tags = merge(local.base_tags, {
    environment = local.normalised_environment
    managed_by  = "terraform"
  })

  encoded_settings = jsonencode({
    environment = local.normalised_environment
    replicas    = var.replicas
    features    = sort(tolist(var.enabled_features))
    tags        = local.effective_tags
  })

  rendered_config = templatefile("${path.module}/templates/app.conf.tftpl", {
    environment = local.normalised_environment
    name        = local.normalised_name
    replicas    = var.replicas
  })
}

resource "terraform_data" "configuration" {
  input = {
    name   = local.normalised_name
    json   = local.encoded_settings
    config = local.rendered_config
    tags   = local.effective_tags
  }
}

output "configuration" {
  value = terraform_data.configuration.output
}
