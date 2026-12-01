const fs = require('fs');
const c = fs.readFileSync('style.css', 'utf8');
console.log('FILE START: [' + c.substring(0, 40) + ']');
const idx = c.indexOf('angeege');
console.log('angeege at index: ' + idx);
if (idx >= 0) {
    console.log('CONTEXT: [' + c.substring(idx - 60, idx + 60) + ']');
}

