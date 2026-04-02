# Patient Microservices System

Implementasi sistem manajemen pasien berbasis **microservices** menggunakan **Node.js**, **gRPC**, dan **RabbitMQ**.

---

## 🎯 Tujuan Project

Project ini bertujuan untuk:

* Mengimplementasikan arsitektur **microservices**
* Menggunakan:

  * **gRPC** untuk komunikasi synchronous (real-time)
  * **RabbitMQ** untuk komunikasi asynchronous (event-driven)
* Menghindari **tight coupling** antar service

---

## 🧠 Konsep Singkat

* **Microservices**: Sistem dibagi menjadi beberapa service yang independen
* **gRPC**: Komunikasi antar service secara langsung (request-response)
* **RabbitMQ**: Komunikasi berbasis event (tidak langsung, melalui queue)

---

## 🏗️ Arsitektur Sistem

```text
Client (Frontend)
      |
      v
Service A (Registration)
  ├── Database (patients)
  ├── gRPC Client ───────────▶ Service B (Medical)
  └── Publish Event ────────▶ RabbitMQ ─────▶ Worker (Service B)
                                   |
                                   v
                          Database (medical_records)
```

---

## 🔁 Alur Data

### 1. Registrasi Pasien (Asynchronous - RabbitMQ)

1. User input data di frontend
2. Request dikirim ke Service A
3. Service A:

   * simpan data ke database
   * kirim event `PATIENT_CREATED` ke RabbitMQ
4. Service B (worker):

   * menerima event
   * membuat rekam medis

---

### 2. Cek Rekam Medis (Synchronous - gRPC)

1. Frontend request ke Service A
2. Service A call Service B via gRPC
3. Service B mengembalikan status/data rekam medis

---

### 3. Data Gabungan

Service A:

* mengambil data pasien
* mengambil data rekam medis via gRPC
* menggabungkan response ke frontend

---

## 📁 Struktur Folder

```text
patient-microservices-system/
├── proto/                     # Contract gRPC
├── rabbitmq/                 # Koneksi RabbitMQ
├── service-a-registration/   # Service A (Pendaftaran)
├── service-b-medical/        # Service B (Rekam Medis)
└── frontend/                 # UI sederhana
```

### Penjelasan:

* **proto/** → definisi gRPC (`medical.proto`)
* **service-a-registration/** → handle request + publish event + gRPC client
* **service-b-medical/** → gRPC server + worker (consumer MQ)
* **rabbitmq/** → helper koneksi
* **frontend/** → UI untuk testing sistem

---

## ⚙️ Teknologi

* Node.js
* Express.js
* gRPC (`@grpc/grpc-js`)
* RabbitMQ (`amqplib`)
* SQLite
* Docker

---

## 🚀 Cara Menjalankan

### 1. Jalankan RabbitMQ

```bash
docker compose up -d
```

---

### 2. Jalankan Service B

```bash
cd service-b-medical
npm install
npm run start:grpc
npm run start:worker
```

---

### 3. Jalankan Service A

```bash
cd service-a-registration
npm install
npm start
```

---

### 4. Jalankan Frontend

```bash
cd frontend
npm install
npm start
```

Akses:

```
http://localhost:4000
```

---

## 🖥️ Cara Testing

1. Input pasien di frontend
2. Data tersimpan → event dikirim ke RabbitMQ
3. Worker memproses → membuat rekam medis
4. Klik detail pasien
5. Gunakan tombol **Check Medical Record**
6. Status akan berubah menjadi **EXISTS**

---

## ⚠️ Aturan Arsitektur

* Setiap service memiliki database sendiri
* Tidak ada akses langsung antar database
* Komunikasi:

  * gRPC → synchronous
  * RabbitMQ → asynchronous
* Frontend hanya berkomunikasi ke Service A

---

## 🎯 Kesimpulan

Sistem ini menunjukkan:

* Integrasi **gRPC + RabbitMQ** dalam microservices
* Pemisahan service berdasarkan domain
* Komunikasi sinkron dan asinkron berjalan bersamaan

---
