import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = 'AIzaSyDMatf9WPTLFowWwhJUqs_ZhKp-FGipf3Q';
const genAI = new GoogleGenerativeAI(apiKey);

async function testKey() {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const result = await model.generateContent("hi");
    console.log("Success:", result.response.text());
  } catch (e) {
    console.error("Error:", e.message);
  }
}

testKey();
