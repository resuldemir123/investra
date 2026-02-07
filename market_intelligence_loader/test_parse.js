const fs = require('fs');
const pdf = require('pdf-parse');

async function testPdf() {
    try {
        const dataBuffer = fs.readFileSync('market_intelligence_loader/test.pdf');
        const data = await pdf(dataBuffer);
        console.log("PDF Text Content:");
        console.log(data.text);
    } catch (err) {
        console.error("PDF Error:", err);
    }
}

testPdf();
