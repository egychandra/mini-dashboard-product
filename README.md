# Frontend Technical Test - Mini Dashboard Product

Project ini adalah implementasi technical test menggunakan **Next.js**, **Tailwind CSS**, dan **React** (tanpa TypeScript).  
Aplikasi ini menampilkan daftar produk dari [Fake Store API](https://fakestoreapi.com/), dengan fitur pencarian, filter kategori, infinite scroll, serta halaman detail produk.

---

## 🚀 Tech Stack
- [Next.js 14](https://nextjs.org/)
- [React 18](https://react.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Axios](https://axios-http.com/)
- [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/) untuk unit testing
- [react-infinite-scroll-component](https://www.npmjs.com/package/react-infinite-scroll-component)

---

## 📦 Instalasi

Clone repo atau ekstrak zip yang sudah diberikan, lalu masuk ke folder project:

```bash
cd mini-dashboard-product
```

Install dependencies sesuai `package.json`:

```bash
npm install
```

---

## 💻 Development

Jalankan server dev (default port `3000`):

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk melihat hasil.

---

## 🏗️ Build & Production

Untuk membuat build production:

```bash
npm run build
```

Lalu jalankan:

```bash
npm run start
```

Server akan berjalan di port `3000`.

---

## 🧪 Testing

Unit test ditulis menggunakan Jest + React Testing Library.  
Beberapa komponen yang diuji:
- `ProductCard`
- `SearchBar`
- `Header`
- `ErrorBox`
- `LoadingSpinner`
- API wrapper (`lib/api.js`)

### Menjalankan test
```bash
npm run test
```

---

## 📁 Struktur Project

```
mini-dashboard-product/
├── __tests__/              # Unit test
│   ├── ProductCard.test.js
│   ├── SearchBar.test.js
│   ├── Header.test.js
│   ├── ErrorBox.test.js
│   ├── LoadingSpinner.test.js
│   └── api.test.js
├── components/             # Reusable components
│   ├── ProductCard.js
│   ├── SearchBar.js
│   ├── Header.js
│   ├── ErrorBox.js
│   └── LoadingSpinner.js
├── lib/
│   └── api.js              # Axios instance & API helpers
├── pages/                  # Next.js pages
│   ├── index.js
│   ├── product/[id].js
│   └── category/[name].js
├── styles/                 # Tailwind styles
│   └── globals.css
├── jest.config.js          # Jest config
├── package.json
└── README.md
```

---

## 🔑 Catatan
- Pastikan **Node.js versi 18+** sudah terinstall.
- Jika ada error `jest-environment-jsdom`, pastikan sudah install:
  ```bash
  npm install --save-dev jest-environment-jsdom
  ```
- Konfigurasi image Next.js sudah pakai `remotePatterns` (bukan `domains` yang deprecated).

---
