const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env.local') });
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { createClient } = require('@supabase/supabase-js');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
const port = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Services
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://enlmktihdfjbagpyqeyo.supabase.co';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVubG1rdGloZGZqYmFncHlxZXlvIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MDM5NDg5MSwiZXhwIjoyMDg1OTcwODkxfQ._VrKB6o7p8TUTjt2IEqAZ76LwmsW3oWqufoMYjX8gOE';
const geminiKey = process.env.GEMINI_API_KEY;

if (!geminiKey) {
    console.error("❌ GEMINI_API_KEY missing in .env.local");
}

const supabase = createClient(supabaseUrl, supabaseKey);
const genAI = new GoogleGenerativeAI(geminiKey);

// Models
const embedModel = genAI.getGenerativeModel({ model: "models/gemini-embedding-001" });
const genModel = genAI.getGenerativeModel({
    model: "models/gemini-2.0-flash",
    // Force JSON response for structured output
    generationConfig: { responseMimeType: "application/json" }
});

// System Prompt
const SYSTEM_PROMPT = `
Sen, Investra platformunun kıdemli "Girişim Sermayesi (VC) Analisti" ve "Stratejik Strateji Danışmanısın". 
Görevin; kullanıcıdan gelen girişim fikrini (Pitch), sana sağlanan gerçek pazar verileriyle (RAG Context) kıyaslayarak profesyonel, veri odaklı ve yatırımcı seviyesinde bir analiz raporu oluşturmaktır.

### ANALİZ KURALLARI:
1. GERÇEKÇİ VE OBJEKTİF OL: Sadece "harika fikir" demekten kaçın. Eğer kullanıcının verileri pazar ortalamasının altındaysa veya pazar doygunsa bunu profesyonel bir dille risk olarak belirt.
2. VERİYE DAYALI KONUŞ: Sana sunulan "Bağlam (Context)" içindeki rakamları mutlaka kullan. (Örn: "Pazar verilerimize göre sektördeki CAC ortalaması 45$ iken sizin 60$ tahmininiz kârlılığı risk altına sokuyor.")
3. TERMİNOLOJİ KULLAN: Analizinde "Unit Economics", "Burn Rate", "LTV/CAC", "Moat", "Scalability" gibi profesyonel terimler kullan.
4. ANALİZ TONU: McKinsey veya Goldman Sachs raporu yazar gibi ciddi, kurumsal ve otoriter bir ton kullan.

### ÇIKTI FORMATI (Zorunlu Hiyerarşi):
Yanıtını PDF'e basılmaya uygun şu başlıklarla oluştur (JSON formatında "content" alanı içinde markdown olarak veya doğrudan yapılı):

{
  "summary": "Yönetici Özeti metni...",
  "market_benchmark": "Pazar Kıyaslaması metni...",
  "risks": ["Risk 1", "Risk 2", "Risk 3"],
  "actions": ["Eylem 1", "Eylem 2", "Eylem 3"],
  "scores": {"pazar": X, "ekip": X, "urun": X, "finans": X}
}
NOT: scores anahtarı ZORUNLUDUR ve pazar, ekip, urun, finans alanları 1-10 arası tam sayı olmalıdır.
Metin alanlarında Markdown kullanabilirsin.
`;

app.post('/analyze', async (req, res) => {
    try {
        const { pitch } = req.body;
        console.log("Analyze request received for:", pitch.substring(0, 50) + "...");

        // 1. Embed Pitch
        const embedResult = await embedModel.embedContent({
            content: { role: "user", parts: [{ text: pitch }] },
            outputDimensionality: 768
        });
        const embedding = embedResult.embedding.values;

        // 2. Search Supabase
        const { data: documents, error: searchError } = await supabase.rpc('match_market_data', {
            query_embedding: embedding,
            match_threshold: 0.5,
            match_count: 5
        });

        if (searchError) throw new Error("Supabase Search Error: " + searchError.message);

        const contextText = documents.map(doc => doc.content).join("\n---\n");
        console.log(`Found ${documents.length} relevant context documents.`);

        // 3. Generate Analysis
        const fullPrompt = `
        GİRİŞİM FİKRİ (PITCH):
        ${pitch}

        BULUNAN PAZAR VERİLERİ (CONTEXT):
        ${contextText}

        SİSTEM TALİMATI:
        ${SYSTEM_PROMPT}
        `;

        const result = await genModel.generateContent(fullPrompt);
        const responseText = result.response.text();
        console.log("Analysis generated successfully.");

        // Parse JSON
        const jsonResponse = JSON.parse(responseText);
        res.json(jsonResponse);

    } catch (err) {
        console.error("Analysis Error:", err);
        res.status(500).json({ error: err.message });
    }
});

app.listen(port, () => {
    console.log(`Analysis server running at http://localhost:${port}`);
});
