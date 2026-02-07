const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI('AIzaSyCIcoCMbrnAYDTsKcRyOM2_2c_MKp3CwMw');

async function test() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const result = await model.generateContent("Hello");
        console.log("Success:", result.response.text());
    } catch (err) {
        console.error("Error:", err);
    }
}
test();
