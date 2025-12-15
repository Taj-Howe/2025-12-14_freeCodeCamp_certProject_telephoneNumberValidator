// ===== DOM ELEMENTS =====
const userInput = document.getElementById("user-input");
const checkBtn = document.getElementById("check-btn");
const clearBtn = document.getElementById("clear-btn");
const resultsDiv = document.getElementById("results-div");

// ===== VALIDATION LOGIC =====

// These regex patterns describe the ONLY acceptable "valid US number" formats
// according to the user stories.
//
// Explanation of each:
// 1) 10 straight digits
//    "5555555555"
const patternPlain10 = /^\d{10}$/;

// 2) Dashes between blocks
//    "555-555-5555"
const patternDash = /^\d{3}-\d{3}-\d{4}$/;

// 3) Parenthesized area code, then 7-digit split with dash
//    "(555)555-5555"
const patternParen = /^\(\d{3}\)\d{3}-\d{4}$/;

// 4) Country code 1, space, AAA-BBB-CCCC
//    "1 555-555-5555"
const patternOneSpaceDash = /^1 \d{3}-\d{3}-\d{4}$/;

// 5) Country code 1, space, (AAA) space BBB-CCCC
//    "1 (555) 555-5555"
const patternOneSpaceParenSpaceDash = /^1 \(\d{3}\) \d{3}-\d{4}$/;

// 6) Country code 1, no spaces, (AAA)BBB-CCCC
//    "1(555)555-5555"
const patternOneParenNoSpaces = /^1\(\d{3}\)\d{3}-\d{4}$/;

// 7) Country code 1, spaces between all groups
//    "1 555 555 5555"
const patternOneSpaces = /^1 \d{3} \d{3} \d{4}$/;

// We'll consider the input valid if it matches ANY of these.
function isValidUSNumberFormat(str) {
  const patterns = [
    patternPlain10,
    patternDash,
    patternParen,
    patternOneSpaceDash,
    patternOneSpaceParenSpaceDash,
    patternOneParenNoSpaces,
    patternOneSpaces
  ];

  return patterns.some((re) => re.test(str));
}

// ===== EVENT HANDLERS =====

function handleCheckClick() {
  const raw = userInput.value;

  // If nothing entered (or just spaces) → alert
  if (raw.trim() === "") {
    alert("Please provide a phone number");
    return;
  }

  const isValid = isValidUSNumberFormat(raw);

  if (isValid) {
    resultsDiv.textContent = `Valid US number: ${raw}`;
  } else {
    resultsDiv.textContent = `Invalid US number: ${raw}`;
  }
}

function handleClearClick() {
  // Spec: "When you click on the #clear-btn element,
  // the content within the #results-div element should be removed."
  resultsDiv.textContent = "";
}

// ===== WIRE UP UI =====
checkBtn.addEventListener("click", handleCheckClick);
clearBtn.addEventListener("click", handleClearClick);

// Bonus: Enter triggers check, Escape clears result (not required but nice)
userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    handleCheckClick();
  }
  if (e.key === "Escape") {
    handleClearClick();
  }
});