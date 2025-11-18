# Menampilkan output penting setelah deployment.

output "frontend_url" {
  description = "URL publik untuk layanan frontend."
  value       = google_cloud_run_v2_service.frontend.uri
}

output "backend_url" {
  description = "URL publik untuk layanan backend."
  value       = google_cloud_run_v2_service.backend.uri
}
