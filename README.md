# Voting dApp - Tugas Praktik Solidity Dasar

Aplikasi voting terdesentralisasi (dApp) yang dibangun menggunakan Solidity, React, dan Web3.js sebagai bagian dari tugas praktik pembelajaran Solidity dasar.

## 📋 Deskripsi Tugas

Proyek ini merupakan implementasi dari sistem pemungutan suara (voting) yang berjalan di blockchain Ethereum. Aplikasi ini mendemonstrasikan konsep-konsep fundamental dalam pengembangan smart contract dan interaksi dengan blockchain.

## 🎯 Tujuan Pembelajaran

1. Memahami dasar-dasar pemrograman Solidity
2. Membuat dan deploy smart contract sederhana
3. Mengintegrasikan smart contract dengan frontend React
4. Menggunakan Web3.js untuk berinteraksi dengan blockchain
5. Memahami konsep decentralized application (dApp)

## 🚀 Fitur Aplikasi

- **Registrasi Kandidat**: Admin dapat mendaftarkan kandidat untuk pemilihan
- **Voting**: Pengguna dapat memberikan suara kepada kandidat pilihan
- **Transparansi**: Semua hasil voting dapat dilihat secara real-time
- **Keamanan**: Setiap alamat wallet hanya dapat voting satu kali
- **Decentralized**: Data tersimpan di blockchain, tidak dapat dimanipulasi

## 🛠️ Teknologi yang Digunakan

- **Solidity**: Bahasa pemrograman untuk smart contract
- **React**: Library JavaScript untuk membangun user interface
- **Vite**: Build tool dan development server
- **Web3.js**: Library untuk berinteraksi dengan Ethereum blockchain
- **MetaMask**: Wallet untuk koneksi ke blockchain

## 📦 Instalasi

1. Clone repository ini:
```bash
git clone https://github.com/Im-A-Nuel/Voting-dApp.git
cd voting-dapp
```

2. Install dependencies:
```bash
npm install
```

3. Jalankan development server:
```bash
npm run dev
```

## 🔧 Konfigurasi

1. Pastikan MetaMask sudah terinstall di browser
2. Hubungkan MetaMask ke testnet Ethereum (misalnya Sepolia atau Goerli)
3. Dapatkan test ETH dari faucet
4. Deploy smart contract ke testnet
5. Update alamat contract di file konfigurasi

## 📚 Struktur Project

```
voting-dapp/
├── src/
│   ├── App.jsx          # Komponen utama aplikasi
│   ├── web3.js          # Konfigurasi Web3
│   ├── abi.json         # ABI smart contract
│   └── assets/          # Asset gambar dan file statis
├── public/              # File publik
└── package.json         # Dependencies dan scripts
```

## 💡 Cara Penggunaan

1. **Connect Wallet**: Klik tombol "Connect Wallet" untuk menghubungkan MetaMask
2. **Lihat Kandidat**: Daftar kandidat akan ditampilkan beserta jumlah suara
3. **Voting**: Pilih kandidat dan klik tombol vote
4. **Konfirmasi Transaksi**: Approve transaksi di MetaMask
5. **Lihat Hasil**: Hasil voting akan terupdate secara otomatis

## 📝 Konsep Solidity yang Dipelajari

- Variables dan Data Types
- Functions dan Modifiers
- Mappings dan Arrays
- Events dan Logging
- Access Control
- State Management
- Gas Optimization

## 🎓 Pembelajaran

Proyek ini mengajarkan:
- Cara menulis smart contract yang aman dan efisien
- Interaksi antara frontend dan blockchain
- Pengelolaan state di smart contract
- Handling transaksi blockchain
- Best practices dalam pengembangan dApp

## 📄 License

MIT License

## 👨‍💻 Author

Im-A-Nuel

---

**Catatan**: Ini adalah proyek pembelajaran. Untuk produksi, diperlukan audit keamanan dan pengujian yang lebih menyeluruh.
