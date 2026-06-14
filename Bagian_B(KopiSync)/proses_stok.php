<?php
header('Content-Type: application/json');

$bahan        = $_POST['bahan']        ?? '';
$qty_input    = (float)($_POST['qty_input']    ?? 0);
$stok_sekarang = (float)($_POST['stok_sekarang'] ?? 0);
$tipe         = $_POST['tipe']         ?? '';

if ($tipe !== 'Barang Keluar') {
    echo json_encode(['valid' => true]);
    exit;
}

if ($qty_input > $stok_sekarang) {
    echo json_encode([
        'valid' => false,
        'pesan' => "Stok $bahan tidak cukup. Sisa: $stok_sekarang, diminta: $qty_input."
    ]);
} else {
    echo json_encode(['valid' => true]);
}
?>