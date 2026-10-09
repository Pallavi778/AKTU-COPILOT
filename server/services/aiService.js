const { GoogleGenAI } = require("@google/genai");
// google's tool (SDK) for talking to gemini 
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});
// This creates your connection. The API key is like your password,
//  so Google knows the call is from you. It is stored in your .env file so it stays hidden.
async function generateContent(prompt) {
  const maxTries = 3;

  for (let attempt = 1; attempt <= maxTries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL,
        contents: prompt,
      });
      console.log(response);
  console.log("Token usage:", response.usageMetadata);
  console.log("Finish reason:", response.candidates?.[0]?.finishReason);
      return response.text;
    } catch (err) {
      const busy = err.status === 503 || err.status === 429;
      if (!busy || attempt === maxTries) {
        throw err;
      }
      // wait 2 seconds, then 4 seconds
      await new Promise((r) => setTimeout(r, attempt * 2000));
    }
  }
}
// we r using llm understanding here we are sending the model and the content to gemini , now on google's server 
// the prompt is cut into tokens , each token gets it's id , embeddings(each token id becomes a list of tokens with meaning)
// positional encoding is done so that the model knows the order , attention(words look at other words , for ex it connects
// the topic in one paper with the same topic in another paper this way the model understands the context of the prompt),
// the linear and softmax gives logits and every possible next token a chance , then the best result is picked , new token is added
// same steps repeated and at last we get the de tokenized text back which the student sees as the result of prediction
module.exports = { generateContent };