const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const parts = fs.readdirSync(root).filter((name) => /^part\d+\.txt$/.test(name)).sort();
const svg = parts.map((name) => fs.readFileSync(path.join(root, name), 'utf8')).join('');
fs.writeFileSync(path.join(root, '..', 'assets', 'ventilador.svg'), svg);
