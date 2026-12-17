const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => res.send('Halo dari latihan dependensi & build!'));

app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));
const = ;
