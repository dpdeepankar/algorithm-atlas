terraform {
  required_version = ">= 1.8.0"
}

variable "release" {
  description = "A deterministic value used to create a visible planned change."
  type        = string
  default     = "v1"
}

resource "terraform_data" "foundation" {
  input = "foundation"
}

resource "terraform_data" "application" {
  input = {
    release       = var.release
    foundation_id = terraform_data.foundation.id
  }
}

resource "terraform_data" "monitoring" {
  input = "independent"
}
