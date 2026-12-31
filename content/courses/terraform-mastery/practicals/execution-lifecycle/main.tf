terraform {
  required_version = ">= 1.8.0, < 2.0.0"
}

variable "network_label" {
  description = "Value produced by the prerequisite network marker."
  type        = string
  default     = "network-ready"
}

variable "application_release" {
  description = "Application release marker used to demonstrate a planned update."
  type        = string
  default     = "v1"
}

resource "terraform_data" "network" {
  input = var.network_label
}

resource "terraform_data" "application" {
  input = {
    network  = terraform_data.network.output
    release  = var.application_release
  }
}

resource "terraform_data" "monitoring" {
  input = "monitoring-ready"
}

output "application_id" {
  description = "Terraform-managed identity of the application marker."
  value       = terraform_data.application.id
}

output "monitoring_id" {
  description = "Terraform-managed identity of the independent monitoring marker."
  value       = terraform_data.monitoring.id
}
