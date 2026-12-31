terraform {
  required_version = ">= 1.5.0"
}

variable "environment" {
  type    = string
  default = "dev"

  validation {
    condition     = contains(["dev", "uat", "prod"], var.environment)
    error_message = "environment must be dev, uat or prod."
  }
}

variable "replica_count" {
  type    = number
  default = 2

  validation {
    condition     = var.replica_count >= 1 && var.replica_count <= 10
    error_message = "replica_count must be between 1 and 10."
  }
}

variable "endpoint" {
  type    = string
  default = "https://service.example.invalid"
}

resource "terraform_data" "deployment" {
  input = {
    environment = var.environment
    replicas    = var.replica_count
    endpoint    = var.endpoint
  }

  lifecycle {
    precondition {
      condition     = var.environment != "prod" || var.replica_count >= 2
      error_message = "Production deployments require at least two replicas."
    }

    postcondition {
      condition     = startswith(self.output.endpoint, "https://")
      error_message = "The resulting endpoint must use HTTPS."
    }
  }
}

check "recommended_replica_floor" {
  assert {
    condition     = var.replica_count >= 2
    error_message = "Warning: replica_count is below the recommended resilience floor."
  }
}

output "deployment_contract" {
  value = terraform_data.deployment.output
}
