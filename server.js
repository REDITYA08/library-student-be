import express from 'express';
import cors from 'cors';
import jalurLogin from './routes/jalurLogin.js';
import jalurBuku from './routes/jalurBuku.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Daftarkan jalur-jalur ke server utama
app.use('/api', jalurLogin);         // Mengarah ke http://localhost:3000/api/login
app.use('/api/books', jalurBuku);   // Mengarah ke http://localhost:3000/api/books

app.listen(PORT, () => console.log(`🚀 BE Server running on http://localhost:${PORT}`));