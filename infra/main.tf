# 1. Enable necessary APIs (Good practice to ensure they are on)
resource "google_project_service" "apis" {
  for_each = toset([
    "run.googleapis.com",
    "sqladmin.googleapis.com",
    "artifactregistry.googleapis.com"
  ])
  service = each.key
  project = var.project_id
  disable_on_destroy = false
}

# 2. Artifact Registry (To store your Docker images)
resource "google_artifact_registry_repository" "repo" {
  location      = var.region
  repository_id = "notex-repo"
  description   = "Docker repository for NoteX"
  format        = "DOCKER"
  project       = var.project_id
}

# 3. Cloud SQL Instance (PostgreSQL)
resource "google_sql_database_instance" "instance" {
  name             = "notex-db-instance-${random_id.db_suffix.hex}"
  region           = var.region
  database_version = "POSTGRES_15"
  project          = var.project_id

  settings {
    tier = "db-custom-1-3840" # Changed from db-f1-micro
    availability_type = "ZONAL"
  }
  deletion_protection = false
}

# Random ID to ensure unique DB name
resource "random_id" "db_suffix" {
  byte_length = 4
}

# 4. Create Database and User
resource "google_sql_database" "database" {
  name     = "notex-db"
  instance = google_sql_database_instance.instance.name
  project  = var.project_id
}

resource "google_sql_user" "users" {
  name     = "notex-user"
  instance = google_sql_database_instance.instance.name
  password = var.db_password
  project  = var.project_id
}