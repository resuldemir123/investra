const pdf = require('pdf-parse'); // The object I got
console.log('Testing pdf.PDFParse...');
try {
    if (pdf.PDFParse) {
        // Mock buffer
        const buffer = Buffer.from('test');
        // Just checking if it's a function we can call, might fail on content
        console.log('pdf.PDFParse is ' + typeof pdf.PDFParse);
    } else {
        console.log('pdf.PDFParse is undefined');
    }
} catch (e) {
    console.log(e);
}
