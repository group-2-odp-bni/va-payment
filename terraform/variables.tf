# Variabel yang dibutuhkan untuk konfigurasi Terraform sederhana.

variable "project_id" {
  description = "ID Proyek Google Cloud Anda."
  type        = string
}

variable "region" {
  description = "Region Google Cloud untuk men-deploy sumber daya."
  type        = string
  default     = "us-central1"
}

variable "backend_image_url" {
  description = "URL of the backend Docker image in Docker Hub (e.g., docker.io/username/image:tag)."
  type        = string
}

variable "frontend_image_url" {
  description = "URL of the frontend Docker image in Docker Hub (e.g., docker.io/username/image:tag)."
  type        = string
}
