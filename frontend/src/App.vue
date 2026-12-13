<script setup>
import { ref, computed } from 'vue'

const menuAktif = ref('Dashboard')

const menu = ['Dashboard', 'Transaksi', 'Laporan']

const transaksi = ref([])

const jenis = ref('Pemasukan')
const kategori = ref('')
const jumlah = ref('')
const keterangan = ref('')

const totalPemasukan = computed(() =>
  transaksi.value
    .filter(item => item.jenis === 'Pemasukan')
    .reduce((total, item) => total + item.jumlah, 0)
)

const totalPengeluaran = computed(() =>
  transaksi.value
    .filter(item => item.jenis === 'Pengeluaran')
    .reduce((total, item) => total + item.jumlah, 0)
)

const saldo = computed(() =>
  totalPemasukan.value - totalPengeluaran.value
)

function tambahTransaksi() {
  if (!kategori.value || !jumlah.value || !keterangan.value) {
    alert('Lengkapi semua data transaksi!')
    return
  }

  transaksi.value.push({
    jenis: jenis.value,
    kategori: kategori.value,
    jumlah: Number(jumlah.value),
    keterangan: keterangan.value
  })

  kategori.value = ''
  jumlah.value = ''
  keterangan.value = ''
}
</script>

<template>
  <div class="app">
    <aside class="sidebar">
      <h2>MyFinance</h2>

      <nav>
        <button
          v-for="item in menu"
          :key="item"
          :class="{ aktif: menuAktif === item }"
          @click="menuAktif = item"
        >
          {{ item }}
        </button>
      </nav>
    </aside>

    <main class="content">
      <h1>{{ menuAktif }}</h1>
      <p>Personal Expense & Monthly Budget Tracker</p>

      <div v-if="menuAktif === 'Dashboard'" class="cards">
        <div class="card">
          <p>Total Pemasukan</p>
          <h2>Rp {{ totalPemasukan.toLocaleString('id-ID') }}</h2>
        </div>

        <div class="card">
          <p>Total Pengeluaran</p>
          <h2>Rp {{ totalPengeluaran.toLocaleString('id-ID') }}</h2>
        </div>

        <div class="card">
          <p>Sisa Saldo</p>
          <h2>Rp {{ saldo.toLocaleString('id-ID') }}</h2>
        </div>
      </div>

      <div v-if="menuAktif === 'Transaksi'" class="card">
        <h2>Tambah Transaksi</h2>

        <form @submit.prevent="tambahTransaksi">
          <label>Jenis Transaksi</label>
          <select v-model="jenis">
            <option>Pemasukan</option>
            <option>Pengeluaran</option>
          </select>

          <label>Kategori</label>
          <input v-model="kategori" placeholder="Contoh: Makanan" />

          <label>Jumlah Uang</label>
          <input
            v-model="jumlah"
            type="number"
            min="1"
            placeholder="Masukkan jumlah uang"
          />

          <label>Keterangan</label>
          <input v-model="keterangan" placeholder="Contoh: Makan siang" />

          <button type="submit" class="simpan">
            Simpan Transaksi
          </button>
        </form>

        <h2>Daftar Transaksi</h2>

        <p v-if="transaksi.length === 0">
          Belum ada transaksi.
        </p>

        <div v-for="(item, index) in transaksi" :key="index" class="item-transaksi">
          {{ item.jenis }} - {{ item.kategori }} -
          Rp {{ item.jumlah.toLocaleString('id-ID') }}
          ({{ item.keterangan }})
        </div>
      </div>

      <div v-if="menuAktif === 'Laporan'" class="card">
  <h2>Riwayat Transaksi</h2>

  <p v-if="transaksi.length === 0">
    Belum ada transaksi.
  </p>

  <div
    v-for="(item, index) in transaksi"
    :key="index"
    class="item-transaksi"
  >
    <strong>{{ item.kategori }}</strong>
    <p>{{ item.keterangan }}</p>
    <p>{{ item.jenis }}</p>
    <strong>
      Rp {{ item.jumlah.toLocaleString('id-ID') }}
    </strong>
  </div>
</div>
    </main>
  </div>
</template>