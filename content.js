console.log("AI Autocomplete Extension is running!");

const box = document.createElement("div");
box.id = "ai-suggestion-box";
document.body.appendChild(box);

let suggestion = "";
let activeEl = null;
let timer = null;

const isEditable = (el) =>
  el &&
  el.nodeType === 1 &&
  (el.tagName === "INPUT" ||
    el.tagName === "TEXTAREA" ||
    el.isContentEditable ||
    el.getAttribute("contenteditable") === "true" ||
    el.getAttribute("role") === "textbox");

function findEditable(el) {
  while (el && el !== document.body) {
    if (isEditable(el)) return el;
    el = el.parentElement;
  }
  return null;
}

function getEditable(event) {
  const selection = window.getSelection();
  let selectedNode = selection?.anchorNode;
  if (selectedNode?.nodeType === Node.TEXT_NODE) selectedNode = selectedNode.parentElement;

  return (
    findEditable(event?.target) ||
    findEditable(document.activeElement) ||
    findEditable(selectedNode)
  );
}

function getText(el) {
  if (!el) return "";
  if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") return el.value;
  return el.innerText || el.textContent || "";
}

function hasSelection(el) {
  if (!el) return false;
  if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
    return el.selectionStart !== el.selectionEnd;
  }
  return window.getSelection()?.toString().length > 0;
}

function hideSuggestion() {
  box.style.display = "none";
  suggestion = "";
  activeEl = null;
}

function showSuggestion(el, text) {
  if (!text || hasSelection(el)) return hideSuggestion();

  const rect = el.getBoundingClientRect();
  suggestion = text;
  activeEl = el;

  box.textContent = text;
  box.style.display = "block";
  box.style.left = rect.left + window.scrollX + "px";
  box.style.top = rect.bottom + window.scrollY + 8 + "px";
}

function requestSuggestion(el) {
  const text = getText(el);

  if (text.trim().length < 3 || hasSelection(el)) return hideSuggestion();

  clearTimeout(timer);

  timer = setTimeout(() => {
    chrome.runtime.sendMessage(
      { type: "GET_AI_SUGGESTION", text },
      (res) => {
        if (chrome.runtime.lastError) return hideSuggestion();
        res?.suggestion ? showSuggestion(el, res.suggestion) : hideSuggestion();
      }
    );
  }, 700);
}

function insertIntoEditable(text) {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return;

  const range = selection.getRangeAt(0);
  range.deleteContents();

  const node = document.createTextNode(text);
  range.insertNode(node);
  range.setStartAfter(node);
  range.setEndAfter(node);

  selection.removeAllRanges();
  selection.addRange(range);
}

function acceptSuggestion(el) {
  if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
    const start = el.selectionStart;
    const end = el.selectionEnd;

    el.value = el.value.slice(0, start) + suggestion + el.value.slice(end);
    const pos = start + suggestion.length;
    el.setSelectionRange(pos, pos);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  } else {
    insertIntoEditable(suggestion);
    el.dispatchEvent(new InputEvent("input", { bubbles: true }));
  }

  hideSuggestion();
}

function handleTyping(event) {
  const el = getEditable(event);
  if (el) requestSuggestion(el);
}

document.addEventListener("input", handleTyping, true);
document.addEventListener("beforeinput", handleTyping, true);

document.addEventListener("keyup", (event) => {
  if (event.key !== "Escape") handleTyping(event);
}, true);

document.addEventListener("keydown", (event) => {
  const el = getEditable(event);

  if (event.key === "Escape") return hideSuggestion();

  if (event.key === "Tab" && el && box.style.display === "block" && suggestion) {
    event.preventDefault();
    acceptSuggestion(el);
  }
}, true);

document.addEventListener("selectionchange", () => {
  if (activeEl && hasSelection(activeEl)) hideSuggestion();
}, true);

document.addEventListener("blur", hideSuggestion, true);
window.addEventListener("scroll", hideSuggestion, true);
window.addEventListener("resize", hideSuggestion);