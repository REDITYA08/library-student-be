import { books } from '../data.js';

    // Fungsi mengambil semua data buku
    export const ambilSemuaBuku = (req, res) => res.json(books);

    // Fungsi menambah buku baru
    export const tambahBukuBaru = (req, res) => {
        const bukuBaru = {
            id: books.length + 1,
            judul: req.body.judul,
            penulis: req.body.penulis,
            sinopsis: req.body.sinopsis,
            category: req.body.category,
            emoji: "📖",
            favorite: false
        };
        books.push(bukuBaru);
        res.json({ success: true, message: "Buku berhasil ditambahkan!" });
    };

    // Fungsi mengubah status favorit (tombol bintang)
    export const gantiStatusFavorit = (req, res) => {
        const id = parseInt(req.params.id);
        const buku = books.find(b => b.id === id);
        if (buku) { 
            buku.favorite = !buku.favorite; 
            res.json({ success: true, current: buku.favorite }); 
        }
    };

    // Fungsi menghapus buku (Balon Pink)
    export const hapusBuku = (req, res) => {
        const id = parseInt(req.params.id);
        const index = books.findIndex(b => b.id === id);
        if (index !== -1) {
            books.splice(index, 1);
            res.json({ success: true, message: "Buku berhasil dihapus!" });
        } else {
            res.status(404).json({ success: false });
        }
    };