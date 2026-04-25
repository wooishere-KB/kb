import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = 'AIzaSyDhL29qVtcgZDxX5HA8XyN3bd9oPIvspeo';
const genAI = new GoogleGenerativeAI(apiKey);

async function listModels() {
  try {
    // There's no direct listModels in the browser/js SDK without using the REST API or another client
    // But we can try to "probe" for common 3.0 IDs
    const probeIDs = [
      'gemini-3.0-flash',
      'gemini-3.0-flash-preview',
      'gemini-3-flash-preview',
      'gemini-3-flash',
      'gemini-2.0-flash-exp',
      'gemini-2.0-flash',
      'gemini-1.5-flash'
    ];
    
    console.log("Probing for Gemini 3.0 models...");
    for (const id of probeIDs) {
      try {
        const model = genAI.getGenerativeModel({ model: id });
        await model.generateContent("test");
        console.log(`[SUCCESS] Found and working: ${id}`);
        process.exit(0);
      } catch (e) {
        console.log(`[FAIL] ${id}`);
      }
    }
  } catch (e) {
    console.error(e);
  }
}

listModels();
