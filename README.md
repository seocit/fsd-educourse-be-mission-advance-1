# Educourse Mission BE Advance

## Fitur yang dikerjakan

### 1. Register & Enkripsi Password (bcrypt)
- Endpoint: `POST /api/auth/register`
- Password di-hash dengan `bcrypt.hash(password, 10)` sebelum disimpan ke database (tidak disimpan sebagai plain text).
- Saat register, dibuat `verification_token` (UUID) yang dikirim ke email user.

### 2. Login & JSON Web Token (JWT)
- Endpoint: `POST /api/auth/login`
- Password dicek dengan `bcrypt.compare`, lalu server membuat JWT berisi `id`, `username`, `email` yang berlaku 1 jam.

### 3. Middleware JWT (`verifyToken`)
- File: `src/middlewares/auth.js`
- Header wajib: `Authorization: Bearer <token>`
- Endpoint yang memakai middleware ini:
  - `GET /api/users`
  - `GET /api/users/:id`
- Endpoint lain belum dipasang middleware.

### 4. Filter, Search, dan Sort
- Endpoint: `GET /api/courses`
- Query yang didukung:
  - `search` → search judul course (`title LIKE %search%`)
  - `category_id` → filter course berdasarkan kategori
  - `order` + `direction` → urutkan data, contoh: `?order=title&direction=ASC`

### 5. Verifikasi Akun via Email
- Endpoint: `GET /api/auth/user-verification?verificationToken=<token>`
- Email dikirim lewat Nodemailer (Mailtrap) berisi link verifikasi.
- Saat link dibuka, `is_verified` user dengan token tersebut diubah menjadi `true`.

### 6. Upload Image
- Endpoint: `POST /api/upload`
- Body: `form-data` dengan key `image`
- File disimpan ke folder `public/images` dengan nama unik (`timestamp-random.ext`).


## Daftar Endpoint

| No | Fitur | Method | Endpoint | Keterangan |
|----|-------|--------|----------|------------|
| 1 | Register & Enkripsi Password | POST | `/api/auth/register` | Password di-hash dengan bcrypt sebelum disimpan |
| 2 | Login & JWT | POST | `/api/auth/login` | Cek password dengan bcrypt, mengembalikan JWT (berlaku 1 jam) |
| 3 | Verifikasi Akun via Email | GET | `/api/auth/user-verification?verificationToken=<token>` | Link dari email; mengubah `is_verified` menjadi `true` |
| 4 | Middleware JWT (`verifyToken`) | GET | `/api/users` | Wajib header `Authorization: Bearer <token>` |
| 5 | Middleware JWT (`verifyToken`) | GET | `/api/users/:id` | Wajib header `Authorization: Bearer <token>` |
| 6 | Filter, Search, Sort | GET | `/api/courses` | Query: `search`, `category_id`, `order`, `direction` |
| 7 | Upload Image | POST | `/api/upload` | Body `form-data`, key `image`; disimpan di `public/images` |

## Query `GET /api/courses`

| Query | Fungsi |
|-------|--------|
| `search` | Cari course berdasarkan judul (`title LIKE %search%`) |
| `category_id` | Filter course berdasarkan kategori |
| `order` + `direction` | Urutkan data, contoh: `?order=title&direction=ASC` |

## Environment Variables (`.env`)
```
SERVER_PORT=3000

# JWT
JWT_SECRET=educourse_secret

# Database
DB_NAME= fsd_educourse
DB_USERNAME= root
DB_PASSWORD= 
DB_DIALECT= mysql
DB_PORT= 3306
DB_HOST= localhost

# NODEMAILER CRED
MAILER_USERNAME=261ea9064209d9
MAILER_PASSWORD=5e767b1bd17d20
```
