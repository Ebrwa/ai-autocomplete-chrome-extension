const apiKeyInput = document.getElementById("apiKey");
const saveButton = document.getElementById("save");
const statusText = document.getElementById("status");

chrome.storage.sync.get(["geminiApiKey"], function (result) {
  if (result.geminiApiKey) {
    apiKeyInput.value = result.geminiApiKey;
  }
});

saveButton.addEventListener("click", function () {
  const apiKey = apiKeyInput.value.trim();

  if (!apiKey) {
    statusText.textContent = "Please enter an API key.";
    statusText.style.color = "red";
    return;
  }

  chrome.storage.sync.set({ geminiApiKey: apiKey }, function () {
    statusText.textContent = "API key saved successfully.";
    statusText.style.color = "green";
  });
});