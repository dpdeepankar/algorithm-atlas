terraform {
  required_version = ">= 1.8.0, < 2.0.0"
}

variable "service_names" {
  description = "Stable service keys used to demonstrate resource instance addresses."
  type        = set(string)
  default     = ["payments", "catalog"]
}

variable "generation" {
  description = "Change this value to observe a planned update."
  type        = number
  default     = 1
}

resource "terraform_data" "service" {
  for_each = var.service_names

  input = {
    name       = each.key
    generation = var.generation
  }
}

output "service_addresses" {
  description = "Stable resource addresses represented by this fixture."
  value       = keys(terraform_data.service)
}
