# NoteX 📝
### Cloud Development Bootcamp Final Project

NoteX is a scalable, cloud-native web application that allows users to create, read, update, and delete (CRUD) notes. The application is architected to run entirely on **Google Cloud Platform (GCP)** using serverless computing, managed databases, and object storage, with infrastructure provisioned via **Terraform**.

---

## 🚀 Live Demo
**[Click here to open NoteX](https://storage.googleapis.com/notex-frontend-cdb-final-project/index.html)**

---

## 🏗 Architecture
The system follows a 3-tier cloud architecture designed for scalability and high availability:

1.  **Frontend (Presentation Layer):**
    * Hosted on **Google Cloud Storage** as a static website.
    * Serves HTML, CSS, and vanilla JavaScript to the client.
    * Talks to the Backend via REST API.

2.  **Backend (Logic Layer):**
    * Developed using **Node.js** and **Express**.
    * Containerized using **Docker**.
    * Deployed on **Google Cloud Run** (Serverless), which handles auto-scaling based on traffic.
    * Images are stored in **Artifact Registry**.

3.  **Database (Data Layer):**
    * **Google Cloud SQL** running **PostgreSQL 15**.
    * Connected securely to Cloud Run using the Auth Proxy.

4.  **Infrastructure as Code (IaC):**
    * **Terraform** is used to provision the Network (VPC), Database, and Artifact Registry.

---

## 🛠 Tech Stack

| Component | Technology | GCP Service |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, JavaScript | Cloud Storage |
| **Backend** | Node.js, Express | Cloud Run |
| **Database** | PostgreSQL | Cloud SQL |
| **Containerization** | Docker | Artifact Registry |
| **Infrastructure** | Terraform | N/A |

---

## 📂 Project Structure

```text
notex-repo/
├── backend/               # Backend API Code
│   ├── Dockerfile         # Container definition
│   ├── package.json       # Node.js dependencies
│   └── server.js          # Express server & DB logic
├── frontend/              # Frontend Static Assets
│   ├── app.js             # API Integration logic
│   ├── index.html         # Main user interface
│   └── styles.css         # Styling
├── infra/                 # Infrastructure as Code
│   ├── main.tf            # Main Terraform resources
│   ├── variables.tf       # Input variables
│   ├── versions.tf        # Provider & Backend config
│   └── .terraform.lock.hcl
└── README.md              # Project Documentation