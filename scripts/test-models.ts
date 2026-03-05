import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function listModels() {
    const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY || "");
    try {
        // There isn't a direct listModels on the genAI object in the SDK usually, 
        // it's usually handled via the discovery API or just testing specific names.
        // But we can try to generate a simple message with a few common names.
        const models = ["gemini-1.5-flash", "gemini-1.5-flash-latest", "gemini-1.5-flash", "gemini-1.5-flash", "gemini-pro"];

        for (const modelName of models) {
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                await model.generateContent("test");
                console.log(`✅ Success with model: ${modelName}`);
            } catch (e: any) {
                console.log(`❌ Fail with model: ${modelName} - ${e.message}`);
            }
        }
    } catch (err: any) {
        console.error("Discovery error:", err.message);
    }
}

listModels();
