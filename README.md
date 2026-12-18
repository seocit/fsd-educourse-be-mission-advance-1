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
