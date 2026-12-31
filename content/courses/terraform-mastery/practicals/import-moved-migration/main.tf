terraform {
  required_version = ">= 1.7.0"
}

resource "terraform_data" "legacy_service" {
  input = {
    service = "catalog"
    tier    = "internal"
  }
}

moved {
  from = terraform_data.legacy_service
  to   = terraform_data.service
}

resource "terraform_data" "service" {
  input = {
    service = "catalog"
    tier    = "internal"
  }
}

output "service_address" {
  value = terraform_data.service.id
}
