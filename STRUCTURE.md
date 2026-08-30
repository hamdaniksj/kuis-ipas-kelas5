# STRUCTURE — Ekspedisi Zamrud

## Lapisan aplikasi
- `client/src/App.tsx`: shell aplikasi dan route halaman utama.
- `client/src/pages/Home.tsx`: state game, bank soal, pengacakan, interaksi jawaban, progres, dan scoreboard.
- `client/src/index.css`: sistem visual, layout editorial, responsivitas, motion, dan aksesibilitas.
- `client/index.html`: metadata, bahasa, dan font.

## Model data soal
`Question` memiliki `question`, `options`, `answer`, `explanation`, `category`, dan `icon`. Fungsi `makeRound()` memilih soal acak dan menghindari soal aktif sebelumnya.

## State permainan
`selected` mengunci jawaban aktif, `score` menghitung poin dasar plus bonus streak, `streak` menghitung jawaban benar beruntun, `answered` menghitung ronde, `best` mencatat streak terbaik, dan `history` menampilkan jejak kategori terakhir.
