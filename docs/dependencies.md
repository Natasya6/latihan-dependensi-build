# Keputusan Pengelolaan Dependensi: Studi Kasus 1 (Dependency Hell)

## 1. Konflik yang ditemukan

| Service | Library | Versi | Cara import |
|---|---|---|---|
| service-a | uuid | 3.4.0 | `require('uuid/v4')` |
| service-b | uuid | 9.0.1 | `require('uuid').v4` |

Kedua versi tidak kompatibel (breaking change pada API import), tetapi
kedua service harus berjalan di satu server.
Bukti: `evidence/32-konflik-versi.txt` (hasil `npm ls uuid` per service).

## 2. Strategi yang dipilih: isolasi container

Setiap service punya `package.json`, `package-lock.json`, dan `Dockerfile`
sendiri (`services/service-a`, `services/service-b`). Dependensi dipasang
dengan `npm ci` di dalam image masing-masing, sehingga tiap service memiliki
`node_modules` yang terpisah.

- Server tunggal
  - container service-a: node_modules/uuid@3.4.0
  - container service-b: node_modules/uuid@9.0.1

Bukti: `evidence/35-run-services.txt` menampilkan service-a memakai uuid 3.4.0
dan service-b memakai uuid 9.0.1, berjalan di mesin yang sama.

## 3. Alternatif yang dipertimbangkan

| Strategi | Kelebihan | Kekurangan | Keputusan |
|---|---|---|---|
| Isolasi container | Tidak ada konflik, tiap service bebas memilih versi | Image lebih banyak, memori dan disk lebih besar | Dipilih |
| Monorepo + npm workspaces | Satu repo, mudah dikelola | Versi berbeda tetap harus dipisah per workspace, kurang isolasi runtime | Tidak dipilih |
| Resolutions / BOM (satu versi untuk semua) | Satu versi, ukuran kecil | Salah satu service harus dipaksa ke versi yang tidak kompatibel, berisiko error | Tidak dipilih |

## 4. Trade-off dan alasan

- Isolasi menghilangkan konflik tanpa mengubah kode salah satu service.
- Biayanya: duplikasi dependensi dan ukuran total image lebih besar.
- Upgrade bisa dilakukan per service secara mandiri, dan service-a dapat
  dimigrasikan ke uuid 9.x kapan pun siap, lalu strategi ini tidak lagi
  dibutuhkan untuk library ini.
- Build tetap reproducible: versi dipin exact dan Dockerfile memakai `npm ci`.
