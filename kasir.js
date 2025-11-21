let keranjang = [];
let totalHarga = 0;

// Fungsi untuk mengubah jumlah porsi dengan tombol +/-
function ubahJumlah(nilai) {
    const inputJumlah = document.getElementById('jumlah');
    let jumlah = parseInt(inputJumlah.value) + nilai;
    
    if (jumlah < 1) jumlah = 1;
    
    inputJumlah.value = jumlah;
}

// Fungsi tambah ke keranjang
function tambahKeranjang() {
    const selectMenu = document.getElementById('menu');
    const jumlah = parseInt(document.getElementById('jumlah').value);
    
    if (selectMenu.value === "") {
        alert("Pilih menu terlebih dahulu!");
        return;
    }
    
    const [nama, hargaStr] = selectMenu.value.split('|');
    const harga = parseInt(hargaStr);
    const total = harga * jumlah;
    
    // Cek apakah item sudah ada di keranjang
    const existingItemIndex = keranjang.findIndex(item => item.nama === nama);
    
    if (existingItemIndex !== -1) {
        // Jika sudah ada, update quantity dan total
        keranjang[existingItemIndex].jumlah += jumlah;
        keranjang[existingItemIndex].total += total;
    } else {
        // Jika belum ada, tambah item baru
        keranjang.push({
            nama: nama,
            harga: harga,
            jumlah: jumlah,
            total: total
        });
    }
    
    // Update total harga
    totalHarga += total;
    
    // Update tampilan keranjang
    updateTampilanKeranjang();
    
    // Reset jumlah ke 1 setelah ditambahkan
    document.getElementById('jumlah').value = 1;
    
    // Beri feedback
    alert(`✅ ${jumlah} ${nama} berhasil ditambahkan ke keranjang!`);
}

// Fungsi update tampilan keranjang
function updateTampilanKeranjang() {
    const isiKeranjang = document.getElementById('isiKeranjang');
    const tabel = document.getElementById('tabel');
    const keranjangKosong = document.getElementById('keranjangKosong');
    const totalHargaElement = document.getElementById('totalHarga');
    
    // Kosongkan isi keranjang
    isiKeranjang.innerHTML = '';
    
    if (keranjang.length === 0) {
        // Tampilkan pesan keranjang kosong
        keranjangKosong.classList.remove('hide');
        tabel.classList.add('hide');
        totalHarga = 0; // Reset total harga
    } else {
        // Sembunyikan pesan keranjang kosong, tampilkan tabel
        keranjangKosong.classList.add('hide');
        tabel.classList.remove('hide');
        
        // Hitung ulang total harga dari keranjang
        totalHarga = keranjang.reduce((sum, item) => sum + item.total, 0);
        
        // Isi tabel dengan item keranjang
        keranjang.forEach((item, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.nama}</td>
                <td>${item.jumlah}</td>
                <td>Rp${item.harga.toLocaleString()}</td>
                <td>Rp${item.total.toLocaleString()}</td>
                <td><span class="delete-btn" onclick="hapusItem(${index})">X</span>
                </td>
            `;
            isiKeranjang.appendChild(row);
        });
        
        // Update total harga
        totalHargaElement.textContent = `Rp${totalHarga.toLocaleString()}`;
    }
}

// HAPUS ITEM
function hapusItem(i) {
    keranjang.splice(i, 1);
    updateTampilanKeranjang(); 
}

// Fungsi proses pembayaran
function prosesPembayaran() {
    if (keranjang.length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }
    
    const metode = document.getElementById('metode').value;
    let biayaAdmin = 0;
    
    // Hitung biaya admin berdasarkan metode
    switch (metode) {
        case 'qris':
            biayaAdmin = 1000;
            break;
        case 'ewallet':
            biayaAdmin = 2000;
            break;
        case 'cash':
        default:
            biayaAdmin = 0;
    }
    
    const totalBayar = totalHarga + biayaAdmin;
    
    // Tampilkan struk
    tampilkanStruk(totalBayar, biayaAdmin);
    
    // Tampilkan tombol reset
    document.getElementById('btnReset').classList.remove('hide');
}

// Fungsi tampilkan struk
function tampilkanStruk(totalBayar, biayaAdmin) {
    const struk = document.getElementById('struk');
    let strukHTML = `
        <h3>🧾 Struk Pembayaran</h3>
        <div class="struk-content">
            <div class="struk-header">
                <strong>RESTORAN RISYAH</strong><br>
                ======================
            </div>
    `;
    
    // Detail pesanan
    keranjang.forEach(item => {
        strukHTML += `
            <div class="struk-item">
                ${item.nama}<br>
                ${item.jumlah} x Rp${item.harga.toLocaleString()} = Rp${item.total.toLocaleString()}
            </div>
        `;
    });
    
    strukHTML += `
            <div class="struk-total">
                ======================<br>
                Subtotal: Rp${totalHarga.toLocaleString()}<br>
                Biaya Admin: Rp${biayaAdmin.toLocaleString()}<br>
                <strong>TOTAL: Rp${totalBayar.toLocaleString()}</strong>
            </div>
            <div class="struk-footer">
                Terima kasih atas kunjungannya!!
            </div>
        </div>
    `;
    
    struk.innerHTML = strukHTML;
    struk.classList.remove('hide');
}

// Fungsi reset transaksi
function resetTransaksi() {
    keranjang = [];
    totalHarga = 0;
    
    // Reset tampilan
    updateTampilanKeranjang();
    
    // Sembunyikan struk dan tombol reset
    document.getElementById('struk').classList.add('hide');
    document.getElementById('btnReset').classList.add('hide');
    
    // Reset form
    document.getElementById('jumlah').value = 1;
    document.getElementById('metode').value = 'cash';
    
    alert("Transaksi baru dimulai!");
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    updateTampilanKeranjang();
});