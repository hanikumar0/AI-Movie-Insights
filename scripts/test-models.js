const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

// Basic env parsing
const envPath = path.join(__dirname, '.env.local');
const envContent = fs.readFileSync(envPath, 'utf8');
const match = envContent.match(/GOOGLE_GEMINI_API_KEY=(.*)/);
const apiKey = match ? match[1].trim() : "";

async function listModels() {
    const genAI = new GoogleGenerativeAI(apiKey);
    const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro", "gemini-1.5-flash-latest"];

    for (const modelName of models) {
        try {
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("test");
            await result.response;
            console.log(`✅ Success with model: ${modelName}`);
        } catch (e) {
            console.log(`❌ Fail with model: ${modelName} - ${e.message}`);
        }
    }
}

listModels();
