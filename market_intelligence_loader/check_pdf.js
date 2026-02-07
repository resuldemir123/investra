const pdfParse = require('pdf-parse');
console.log('Type:', typeof pdfParse);
console.log('Value:', pdfParse);
if (typeof pdfParse === 'function') {
    console.log('It is a function');
} else {
    console.log('It is NOT a function');
}
