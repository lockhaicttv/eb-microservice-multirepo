const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'proto');
const destDir = path.join(__dirname, '..', 'dist', 'proto');

fs.rmSync(destDir, { recursive: true, force: true });
fs.cpSync(srcDir, destDir, { recursive: true });
console.log('[eb-protobuf] copied proto/ -> dist/proto/');
