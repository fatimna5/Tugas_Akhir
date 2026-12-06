Database Design

Database digunakan untuk menyimpan data keuangan pengguna.

1. Tabel Transactions

Untuk menyimpan pemasukan dan pengeluaran.

Kolom| Tipe Data
id| INTEGER
type| TEXT
category| TEXT
amount| REAL
description| TEXT
transaction_date| TEXT

2. Tabel Budgets

Untuk menyimpan anggaran bulanan.

Kolom| Tipe Data
id| INTEGER
category| TEXT
amount| REAL
month| INTEGER
year| INTEGER
Kolom| Tipe Data
id| INTEGER
category| TEXT
amount| REAL
month| INTEGER
year| INTEGER