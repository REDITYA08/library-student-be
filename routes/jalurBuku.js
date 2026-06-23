import express from 'express';
    import { ambilSemuaBuku, tambahBukuBaru, gantiStatusFavorit, hapusBuku } from '../controllers/logikaBuku.js';

    const router = express.Router();

    // Menghubungkan alamat URL urusan buku dengan fungsinya masing-masing
    router.get('/', ambilSemuaBuku);
    router.post('/', tambahBukuBaru);
    router.patch('/:id/favorite', gantiStatusFavorit);
    router.delete('/:id', hapusBuku);

    export default router;