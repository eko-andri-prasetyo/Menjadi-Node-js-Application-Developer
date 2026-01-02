const fs = require('fs');
const path = require('path');

function readDirAndWriteFile() {
  // 1. Baca semua isi direktori saat ini
  const files = fs.readdirSync(__dirname);

  // 2. Filter hanya yang merupakan direktori
  const folders = files.filter(file => {
    const filePath = path.join(__dirname, file);
    return fs.statSync(filePath).isDirectory();
  });

  // 3. Urutkan secara alfabet (ascending)
  folders.sort();

  // 4. Gabungkan menjadi string dipisah koma
  const output = folders.join(',');

  // 5. Tulis ke dalam file out.txt
  fs.writeFileSync(path.join(__dirname, 'out.txt'), output);
}

readDirAndWriteFile();
