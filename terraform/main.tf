terraform {
  required_version = ">= 1.5"
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.0"
    }
  }
}

provider "google" {
  project = var.project_id
  region  = var.region
}

resource "google_project_service" "apis" {
  for_each = toset([
    "run.googleapis.com",
    "secretmanager.googleapis.com",
    "iam.googleapis.com",
  ])
  project            = var.project_id
  service            = each.key
  disable_on_destroy = false
}

# 4. Buat Service Account untuk backend agar bisa mengakses secret
resource "google_service_account" "backend_sa" {
  project      = var.project_id
  account_id   = "va-payment-backend-sa"
  display_name = "VA Payment Backend Service Account"
  depends_on   = [google_project_service.apis]
}

# 5. Deploy layanan backend (va-payment-service)
resource "google_cloud_run_v2_service" "backend" {
  project             = var.project_id
  name                = "va-payment-service"
  location            = var.region
  deletion_protection = false

  template {
    service_account = google_service_account.backend_sa.email
    scaling {
      min_instance_count = 0 # Skala ke nol untuk hemat biaya
      max_instance_count = 2 # Batasi skala maks untuk hemat biaya
    }
    containers {
      image = var.backend_image_url
      ports { container_port = 8080 }

      # Ambil secrets dan masukkan sebagai environment variable
      env {
        name = "BNI_API_KEY"
        value_source {
          secret_key_ref {
            secret  = "bni-api-key" # Hardcode name
            version = "latest"
          }
        }
      }
      env {
        name = "WEBHOOK_SECRET"
        value_source {
          secret_key_ref {
            secret  = "webhook-secret" # Hardcode name
            version = "latest"
          }
        }
      }
    }
  }
  depends_on = [
    google_service_account.backend_sa
  ]
}

# 6. Deploy layanan frontend (va-payment)
resource "google_cloud_run_v2_service" "frontend" {
  project             = var.project_id
  name                = "va-payment"
  location            = var.region
  deletion_protection = false

  template {
    labels = {
      "manual-redeploy-timestamp" = formatdate("YYYYMMDDhhmmss", timestamp())
    }
    scaling {
      min_instance_count = 0 # Skala ke nol untuk hemat biaya
      max_instance_count = 2 # Batasi skala maks untuk hemat biaya
    }
    containers {
      image = var.frontend_image_url

      # Inject URL backend sebagai environment variable ke frontend
      env {
        name  = "NEXT_PUBLIC_API_URL"
        value = google_cloud_run_v2_service.backend.uri
      }
    }
  }
  depends_on = [
    google_project_service.apis,
    google_cloud_run_v2_service.backend
  ]
}

# 7. Izinkan akses publik (unauthenticated) ke kedua layanan
resource "google_cloud_run_v2_service_iam_member" "backend_public_access" {
  project  = var.project_id
  name     = google_cloud_run_v2_service.backend.name
  location = var.region
  role     = "roles/run.invoker"
  member   = "allUsers"
}

resource "google_cloud_run_v2_service_iam_member" "frontend_public_access" {
  project  = var.project_id
  name     = google_cloud_run_v2_service.frontend.name
  location = var.region
  role     = "roles/run.invoker"
  member   = "allUsers"
}
