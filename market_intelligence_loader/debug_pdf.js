const pdf = require('pdf-parse');
console.log('Type of pdf:', typeof pdf);
console.log('pdf export keys:', Object.keys(pdf));
if (typeof pdf !== 'function') {
    console.log('Is there a default export?', pdf.default);
}
