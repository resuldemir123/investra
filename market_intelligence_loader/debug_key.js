const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI('AIzaSyC-uwYgrVCYdLXL4UKv1ndTien-FWIHx-U');

async function listModels() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        console.log("Attempting a simple generation test...");
        const result = await model.generateContent("Hello");
        console.log("Generation successful:", result.response.text());
    } catch (error) {
        console.error("Error details:", error);
    }
}

listModels();
