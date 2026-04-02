# 🏥 Patient Microservices System

Microservices-based patient management system using **Node.js**, **gRPC**, and **RabbitMQ**.

---

## 🎯 Project Goal

Build a distributed system with:

* **Service A (Registration Service)** → handles patient data
* **Service B (Medical Record Service)** → handles medical records
* Communication:

  * **gRPC (synchronous)** → real-time communication
  * **RabbitMQ (asynchronous)** → event-driven processing

---

## 🧠 Architecture Overview

```
Client (Frontend)
        │
        ▼
Service A (Registration)
  ├── gRPC ─────────────▶ Service B (Medical - gRPC Server)
  └── RabbitMQ ────────▶ Service B (Worker / Consumer)
```

---

## 🔁 Data Flow

### 1. Patient Registration (Async via RabbitMQ)

1. Client sends request to Service A
2. Service A:

   * saves patient to database
   * publishes event `PATIENT_CREATED`
3. Service B:

   * consumes event
   * creates initial medical record

---

### 2. Real-time Communication (Sync via gRPC)

* Service A calls Service B using gRPC
* Example:

  * check if medical record exists
  * fetch medical record

---

### 3. Aggregated Data (Optional)

* Service A fetches patient data
* Calls Service B via gRPC
* Combines and returns result

---

## ⚠️ Architectural Rules

* Each service has its own database (**Database Isolation**)
* No direct database access between services
* Communication only via:

  * gRPC (sync)
  * RabbitMQ (async)
* Use **contract-first** approach with `.proto`

---

## 🧱 Tech Stack

* Node.js
* gRPC → `@grpc/grpc-js`
* Proto Loader → `@grpc/proto-loader`
* RabbitMQ → `amqplib`
* Docker → for RabbitMQ
* Database → SQLite / PostgreSQL / MongoDB

---

## 📁 Project Structure

```
patient-microservices-system/
│
├── proto/
│   └── medical.proto
│
├── service-a-registration/
│   ├── src/
│   │   ├── app.js
│   │   ├── grpc/
│   │   │   └── client.js
│   │   ├── mq/
│   │   │   └── producer.js
│   │   ├── controllers/
│   │   │   └── patientController.js
│   │   ├── models/
│   │   │   └── patientModel.js
│   │   ├── db/
│   │   │   └── connection.js
│   │   └── config/
│   │       └── config.js
│   ├── package.json
│   └── .env
│
├── service-b-medical/
│   ├── src/
│   │   ├── grpc/
│   │   │   └── server.js
│   │   ├── mq/
│   │   │   └── consumer.js
│   │   ├── services/
│   │   │   └── medicalService.js
│   │   ├── models/
│   │   │   └── medicalModel.js
│   │   ├── db/
│   │   │   └── connection.js
│   │   └── config/
│   │       └── config.js
│   ├── package.json
│   └── .env
│
├── rabbitmq/
│   └── connection.js
│
├── docker-compose.yml
└── README.md
```

---

## 📩 Event Design

Example message:

```json
{
  "event": "PATIENT_CREATED",
  "timestamp": "2026-01-01T00:00:00Z",
  "data": {
    "patient_id": "P001",
    "name": "Budi",
    "birth_date": "2000-01-01"
  }
}
```

---

## 🔌 gRPC Contract

Defined in:

```
proto/medical.proto
```

Must include:

* `GetMedicalRecord`
* `CheckMedicalRecordExists`

---

## ⚙️ How to Run

### 1. Start RabbitMQ (Docker)

```bash
docker-compose up -d
```

RabbitMQ UI:

* http://localhost:15672
* username: admin
* password: admin123

---

### 2. Run Service B

```bash
cd service-b-medical
npm install
node src/grpc/server.js
node src/mq/consumer.js
```

---

### 3. Run Service A

```bash
cd service-a-registration
npm install
node src/app.js
```

---

## 🚫 Limitations

* No monolithic architecture
* No shared database
* Must use both gRPC and RabbitMQ
* No direct service-to-database access

---

## 🎯 Summary

* Service A → handles input & publishes events
* Service B → processes events & serves data
* gRPC → real-time communication
* RabbitMQ → asynchronous processing

---

## 🚀 Future Improvements

* Retry mechanism for failed messages
* Logging & monitoring
* API Gateway
* Authentication system

---
