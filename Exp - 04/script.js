(function () {
  const str1El = document.getElementById("str1");
  const str2El = document.getElementById("str2");
  const btnCompare = document.getElementById("btn-compare");
  const btnClear = document.getElementById("btn-clear");
  const warningEl = document.getElementById("warning");
  const resultsEl = document.getElementById("results");
  const outStr1 = document.getElementById("out-str1");
  const outStr2 = document.getElementById("out-str2");
  const outLength = document.getElementById("out-length");
  const outLoose = document.getElementById("out-loose");
  const outStrict = document.getElementById("out-strict");
  const outLowercase = document.getElementById("out-lowercase");
  const outLocale = document.getElementById("out-locale");

  // Show/hide warning
  function showWarning(msg) {
    warningEl.textContent = msg;
    warningEl.style.display = "block";
    resultsEl.hidden = true;
  }

  function hideWarning() {
    warningEl.textContent = "";
    warningEl.style.display = "none";
  }

  function showResults() {
    resultsEl.hidden = false;
  }

  function normalizeInput(s) {
    if (s == null) return "";
    return s.trim();
  }

  function formatRawInput(s) {
    if (s === "") return '"" (empty)';
    if (s === " ") return '" " (space)';
    return `"${s}"`;
  }

  // User-defined function to compare strings in lowercase
  function compareLowercaseStrings(str1, str2) {
    const lower1 = str1.toLowerCase();
    const lower2 = str2.toLowerCase();
    return {
      areEqual: lower1 === lower2,
      lowercase1: lower1,
      lowercase2: lower2
    };
  }

  function compareStrings(s1, s2) {
    s1 = normalizeInput(s1);
    s2 = normalizeInput(s2);

    // Show raw inputs
    outStr1.textContent = formatRawInput(s1);
    outStr2.textContent = formatRawInput(s2);

    // Length comparison
    if (s1.length === s2.length) {
      outLength.textContent = `Both are equal length (${s1.length} characters).`;
    } else if (s1.length > s2.length) {
      outLength.textContent = `"${s1}" is longer than "${s2}" (${s1.length} vs ${s2.length}).`;
    } else {
      outLength.textContent = `"${s2}" is longer than "${s1}" (${s2.length} vs ${s1.length}).`;
    }

    // Loose equality (==)
    try {
      outLoose.textContent = String(s1 == s2);
    } catch (e) {
      outLoose.textContent = "Error evaluating ==.";
    }

    // Strict equality (===)
    try {
      outStrict.textContent = String(s1 === s2);
    } catch (e) {
      outStrict.textContent = "Error evaluating ===.";
    }

    // Lowercase comparison (user-defined function)
    try {
      const lowercaseResult = compareLowercaseStrings(s1, s2);
      if (lowercaseResult.areEqual) {
        outLowercase.textContent = `True - "${lowercaseResult.lowercase1}" equals "${lowercaseResult.lowercase2}" when converted to lowercase.`;
      } else {
        outLowercase.textContent = `False - "${lowercaseResult.lowercase1}" does not equal "${lowercaseResult.lowercase2}" when converted to lowercase.`;
      }
    } catch (e) {
      outLowercase.textContent = "Error evaluating lowercase comparison.";
    }

    // localeCompare
    try {
      const cmp = s1.localeCompare(s2);
      if (cmp === 0) {
        outLocale.textContent = `"${s1}" and "${s2}" are the same according to localeCompare (0).`;
      } else if (cmp < 0) {
        outLocale.textContent = `"${s1}" comes before "${s2}" alphabetically (localeCompare returned ${cmp}).`;
      } else {
        outLocale.textContent = `"${s1}" comes after "${s2}" alphabetically (localeCompare returned ${cmp}).`;
      }
    } catch (e) {
      outLocale.textContent = "Error evaluating localeCompare.";
    }

    showResults();
  }

  btnCompare.addEventListener("click", function () {
    hideWarning();
    const s1 = str1El.value;
    const s2 = str2El.value;

    if (!normalizeInput(s1) && !normalizeInput(s2)) {
      showWarning("Please enter at least one string to compare.");
      return;
    }

    compareStrings(s1, s2);
  });

  btnClear.addEventListener("click", function () {
    str1El.value = "";
    str2El.value = "";
    hideWarning();
    resultsEl.hidden = true;
  });

  // Enter key triggers compare
  [str1El, str2El].forEach(el =>
    el.addEventListener("keydown", function (e) {
      if (e.key === "Enter") btnCompare.click();
    })
  );

  console.log("String comparison script initialized");
})();
