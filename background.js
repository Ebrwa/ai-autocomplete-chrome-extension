chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "GET_AI_SUGGESTION") {
    getGeminiSuggestion(message.text)
      .then((suggestion) => {
        sendResponse({ suggestion });
      })
      .catch((error) => {
        console.error("Gemini error:", error);
        sendResponse({ suggestion: "" });
      });

    return true;
  }
});

async function getGeminiSuggestion(text) {
  const result = await chrome.storage.sync.get(["geminiApiKey"]);
  const apiKey = result.geminiApiKey;

  if (!apiKey) {
    console.error("No Gemini API key found.");
    return "";
  }

  const prompt = `
You are an autocomplete engine.
Continue the user's text naturally.

Rules:
- Return only the completion.
- Do not repeat the user's text.
- Keep it short.
- Maximum 8 words.
- No quotes.

User text:
${text}
`;

  const models = [
    "gemini-3.1-flash-lite",
    "gemini-flash-latest",
    "gemini-3.5-flash"
  ];

  for (const model of models) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: prompt }]
              }
            ]
          })
        }
      );

      const data = await response.json();
      console.log("Gemini model:", model, data);

      if (response.ok) {
        return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
      }

      console.warn("Model failed:", model, data?.error?.message);
    } catch (error) {
      console.warn("Model error:", model, error);
    }
  }

  return "";
}