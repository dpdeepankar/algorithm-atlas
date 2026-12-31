terraform {
  required_version = ">= 1.10.0"
}

variable "optional_label" {
  type     = string
  default  = null
  nullable = true
}

variable "short_lived_demo_token" {
  type        = string
  default     = null
  nullable    = true
  sensitive   = true
  ephemeral   = true
  description = "Optional placeholder demonstrating an ephemeral input. Never use a real credential in this local lab."
}

resource "terraform_data" "producer" {
  input = "producer-created-at-apply"
}

resource "terraform_data" "consumer" {
  input = {
    producer_id = terraform_data.producer.id
    label       = var.optional_label
  }
}

output "producer_id" {
  value = terraform_data.producer.id
}

output "consumer_input" {
  value = terraform_data.consumer.input
}

output "token_supplied" {
  value = var.short_lived_demo_token != null
}
