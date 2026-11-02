require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const sentences = [
  "I have an exam tomorrow",
  "I am studying for my test",
  "I am cooking pasta tonight",
];

function cosineSimilarity(a, b) {
  let dot = 0, lenA = 0, lenB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    lenA += a[i] * a[i];
    lenB += b[i] * b[i];
  }
  return dot / (Math.sqrt(lenA) * Math.sqrt(lenB));
}

async function main() {
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: sentences,
  });

  const vectors = response.embeddings.map((e) => e.values);

  console.log("Numbers in one embedding:", vectors[0].length);

  for (let i = 0; i < sentences.length; i++) {
    for (let j = i + 1; j < sentences.length; j++) {
      const score = cosineSimilarity(vectors[i], vectors[j]);
      console.log(`"${sentences[i]}"  vs  "${sentences[j]}"  =>  ${score.toFixed(3)}`);
    }
  }
}

main();