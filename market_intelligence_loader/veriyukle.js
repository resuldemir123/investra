const { createClient } = require('@supabase/supabase-js');
const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse'); // Doğru kullanım bu şekildedir

// Kimlik Bilgileri
const supabase = createClient('https://enlmktihdfjbagpyqeyo.supabase.co', 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVubG1rdGloZGZqYmFncHlxZXlvIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDM5NDg5MSwiZXhwIjoyMDg1OTcwODkxfQ._VrKB6o7p8TUTjt2IEqAZ76LwmsW3oWqufoMYjX8gOE');
const genAI = new GoogleGenerativeAI('AIzaSyC-uwYgrVCYdLXL4UKv1ndTien-FWIHx-U');

const embedModel = genAI.getGenerativeModel({ model: "models/gemini-embedding-001" });

// Bekleme fonksiyonu (ms cinsinden)
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function veriyiVektörleştirVeYukle(metin, kaynakAdi) {
    // Kotayı korumak için parça boyutunu biraz büyütüp parça sayısını azaltıyoruz
    const parcalar = metin.match(/[\s\S]{1,3000}/g) || [];
    console.log(`📦 ${kaynakAdi} dosyası ${parcalar.length} parçaya bölündü.`);

    for (let i = 0; i < parcalar.length; i++) {
        const parca = parcalar[i];
        let success = false;
        let retryCount = 0;

        while (!success && retryCount < 5) { // Max 5 retries
            try {
                // 1. Gemini ile vektöre çevir
                const result = await embedModel.embedContent({
                    content: { role: "user", parts: [{ text: parca }] },
                    outputDimensionality: 768
                });
                const embedding = result.embedding.values;

                // 2. Supabase'e kaydet
                const { error } = await supabase
                    .from('market_intelligence')
                    .insert({
                        content: parca,
                        metadata: {
                            source: kaynakAdi,
                            chunk_index: i,
                            date: new Date()
                        },
                        embedding: embedding
                    });

                if (error) throw error;
                console.log(`   ✅ Parça ${i + 1}/${parcalar.length} yüklendi.`);
                success = true;

                // Her başarılı işlemden sonra bekle (Rate Limit Safe)
                await wait(5000); // 5 saniye bekle
            } catch (err) {
                if (err.message && err.message.includes('429')) {
                    retryCount++;
                    console.log(`⚠️ Kota doldu (429)! 60 saniye bekleniyor... (Deneme ${retryCount}/5)`);
                    await wait(60000); // 60 saniye bekle
                } else {
                    console.error(`❌ Hata (${kaynakAdi} - Parça ${i}):`, err.message);
                    break; // Diğer hatalarda (auth vs) bu parçayı geç
                }
            }
        }
    }
}

async function pdfYukle(dosyaYolu) {
    try {
        const dataBuffer = fs.readFileSync(dosyaYolu);
        // "pdf-parse" export structure checks out as an object with PDFParse class
        const { PDFParse } = require('pdf-parse');
        const parser = new PDFParse({ data: dataBuffer });
        const data = await parser.getText();

        const temizMetin = data.text.replace(/\s+/g, " ").trim();
        if (temizMetin.length < 10) {
            console.log(`⚠️ ${dosyaYolu} içeriği boş veya okunamadı.`);
            return;
        }

        await veriyiVektörleştirVeYukle(temizMetin, path.basename(dosyaYolu));
    } catch (err) {
        console.error(`❌ PDF İşleme Hatası (${dosyaYolu}):`, err.message);
    }
}

// Ana Çalıştırma Bloğu
(async () => {
    const folderPath = './dosyalar';
    if (fs.existsSync(folderPath)) {
        const files = fs.readdirSync(folderPath);
        const pdfFiles = files.filter(file => file.toLowerCase().endsWith('.pdf'));

        console.log(`📂 Toplam ${pdfFiles.length} PDF dosyası bulundu.`);

        for (const file of pdfFiles) {
            const fullPath = path.join(folderPath, file);
            console.log(`🚀 İşleniyor: ${file}`);
            await pdfYukle(fullPath);
        }
        console.log("🏁 Tüm işlemler tamamlandı.");
    } else {
        console.log("⚠️ 'dosyalar' klasörü bulunamadı!");
    }
})();