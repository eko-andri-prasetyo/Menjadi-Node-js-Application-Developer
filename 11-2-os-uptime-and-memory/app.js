const os = require('os');
 
setTimeout(() => {
  console.log(process.uptime()); // cetak uptime dari process
  console.log(os.uptime()); // cetak uptime dari sistem operasi
  console.log(os.totalmem()); // cetak total memori yang tersedia di sistem operasi
  console.log(process.memoryUsage().heapTotal); // cetak total heap memori
}, 1000);
