import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI("AIzaSyBf10sJ39v1bUcsJOWw-nvV-gCGCPxCRgM");
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function run() {
    try {
        const result = await model.generateContent("hello");
        console.log("SUCCESS:", result.response.text());
    } catch (e) {
        console.error("ERROR::", e);
    }
}

run();
