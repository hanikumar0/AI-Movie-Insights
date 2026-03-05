const fs = require('fs');
const path = require('path');
const axios = require('axios');

async function listModels() {
    const envPath = path.join(__dirname, '.env.local');
    const envContent = fs.readFileSync(envPath, 'utf8');
    const match = envContent.match(/GOOGLE_GEMINI_API_KEY=(.*)/);
    const apiKey = match ? match[1].trim() : "";

    try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
        const response = await axios.get(url);
        console.log("Available Models:");
        response.data.models.forEach(m => {
            console.log(`- ${m.name} (supports: ${m.supportedGenerationMethods.join(', ')})`);
        });
    } catch (err) {
        console.error("Error listing models:", err.response?.data || err.message);
    }
}

listModels();
