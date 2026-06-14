const STORAGE_KEY = 'kopisync_transaksi';

const BAHAN_CONFIG = {
    'Biji Kopi Arabika': { satuan: 'kg',  warning: 5,  kritis: 2  },
    'Susu Oat':          { satuan: 'L',   warning: 5,  kritis: 2  },
    'Gelas Es (Large)':  { satuan: 'pcs', warning: 20, kritis: 10 },
};

const DUMMY_DATA = [
    { id: 1, waktu: '2026-04-15T08:00:00', bahan: 'Gelas Es (Large)',  tipe: 'Barang Masuk',  qty: 30, catatan: '', barista: 'Staf' },
    { id: 2, waktu: '2026-04-15T08:30:00', bahan: 'Biji Kopi Arabika', tipe: 'Barang Masuk',  qty: 10, catatan: '', barista: 'Staf' },
    { id: 3, waktu: '2026-04-15T10:00:00', bahan: 'Susu Oat',          tipe: 'Barang Masuk', qty: 10, catatan: '', barista: 'Staf' },
];

function getTransaksi() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DUMMY_DATA));
        return DUMMY_DATA;
    }
    return JSON.parse(raw);
}

function saveTransaksi(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function addTransaksi(bahan, tipe, qty, catatan, barista) {
    const list = getTransaksi();
    const newItem = {
        id: Date.now(),
        waktu: new Date().toISOString(),
        bahan, tipe,
        qty: parseFloat(qty),
        catatan: catatan || '',
        barista: barista || 'Dillon',
    };
    list.push(newItem);
    saveTransaksi(list);
    return newItem;
}

function hitungStok() {
    const list = getTransaksi();
    const stok = {};
    Object.keys(BAHAN_CONFIG).forEach(b => stok[b] = 0);
    list.forEach(t => {
        if (stok[t.bahan] === undefined) stok[t.bahan] = 0;
        if (t.tipe === 'Barang Masuk')  stok[t.bahan] += t.qty;
        if (t.tipe === 'Barang Keluar') stok[t.bahan] -= t.qty;
    });
    return stok;
}

function statusStok(bahan, jumlah) {
    const cfg = BAHAN_CONFIG[bahan];
    if (!cfg) return 'aman';
    if (jumlah <= cfg.kritis)  return 'kritis';
    if (jumlah <= cfg.warning) return 'warning';
    return 'aman';
}

function formatWaktu(iso) {
    return new Date(iso).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' });
}