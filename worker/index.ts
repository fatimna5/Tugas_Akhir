import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.json({
    pesan: 'Backend MyFinance berhasil berjalan!',
  })
})

app.get('/transaksi', (c) => {
  return c.json({
    pesan: 'Halaman API transaksi MyFinance',
    data: [],
  })
})

export default app