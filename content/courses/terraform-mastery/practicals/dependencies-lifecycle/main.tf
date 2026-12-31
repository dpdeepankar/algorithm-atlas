terraform {
  required_version = ">= 1.8.0, < 2.0.0"
}

variable "release_generation" {
  description = "Increment to trigger a release-marker replacement."
  type        = number
  default     = 1
}

variable "dependency_label" {
  description = "Value consumed by the dependent resource to create an implicit edge."
  type        = string
  default     = "permission-ready"
}

resource "terraform_data" "dependency" {
  input = var.dependency_label
}

resource "terraform_data" "release_marker" {
  triggers_replace = var.release_generation
}

resource "terraform_data" "workload" {
  input = {
    name = "demo-workload"
  }

  lifecycle {
    create_before_destroy = true
    replace_triggered_by  = [terraform_data.release_marker]
    precondition {
      condition     = length(var.dependency_label) > 0
      error_message = "dependency_label must not be empty."
    }
  }

  depends_on = [terraform_data.dependency]
}

output "workload_id" {
  description = "Terraform-managed identity of the demo workload."
  value       = terraform_data.workload.id
}

output "dependency_id" {
  description = "Terraform-managed identity of the prerequisite object."
  value       = terraform_data.dependency.id
}
