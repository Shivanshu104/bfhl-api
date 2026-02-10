import fetch from "node-fetch";

export const getAIAnswer = async (question, apiKey) => {
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not defined in the environment variables.");
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `Answer in one word only: ${question}` }] }],
      }),
    }
  );

  const json = await response.json();

  // Log the full API response for debugging
  console.log("API Response:", JSON.stringify(json, null, 2));

  // Handle API errors
  if (json.error) {
    throw new Error(json.error.message || "API Error");
  }

  // Add error handling for unexpected response structure
  if (!json.candidates || !json.candidates[0] || !json.candidates[0].content || !json.candidates[0].content.parts || !json.candidates[0].content.parts[0] || !json.candidates[0].content.parts[0].text) {
    throw new Error("Unexpected API response structure");
  }

  const fullResponse = json.candidates[0].content.parts[0].text;

  // Extract the most relevant word (e.g., the word after "is")
  const match = fullResponse.match(/is\s+(\w+)/i);
  if (match && match[1]) {
    return match[1];
  }

  // Fallback to the first word if no match is found
  return fullResponse.split(" ")[0];
};