terraform {
  required_version = ">= 1.8.0, < 2.0.0"
}

variable "network_label" {
  type        = string
  description = "Value exported by the network marker."
  default     = "network-ready"
}

variable "application_release" {
  type        = string
  description = "Application release marker."
  default     = "v1"
}

resource "terraform_data" "network" {
  input = var.network_label
}

resource "terraform_data" "application" {
  input = {
    network = terraform_data.network.output
    release = var.application_release
  }
}

resource "terraform_data" "monitoring" {
  input = "monitoring-ready"
}

output "application_id" {
  value       = terraform_data.application.id
  description = "Application marker identity."
}
