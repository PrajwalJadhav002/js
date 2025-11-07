document.addEventListener("DOMContentLoaded", () => {
  // Get DOM elements (now safe)
  const input = document.getElementById("target");
  const submitBtn = document.getElementById("submitBtn");
  const startBtn = document.getElementById("startBtn");
  const resetBtn = document.getElementById("resetBtn");
  const messageEl = document.getElementById("message");
  const countdownText = document.getElementById("countdownText");
  // sanity check
  if (
    !input ||
    !submitBtn ||
    !startBtn ||
    !resetBtn ||
    !messageEl ||
    !countdownText
  ) {
    console.error("One or more DOM elements are missing. Check IDs inHTML.");
    return;
  }

  let targetDate = null;
  let timerId = null;

  function setMessage(txt, isError = true) {
    messageEl.textContent = txt || "";
    messageEl.style.color = isError ? "#b03" : "#0a6";
  }

  // Parse datetime-local robustly (handles missing seconds in some browsers)
  function parseDatetimeLocal(value) {
    if (!value) return null;
    // If value is of form "YYYY-MM-DDTHH:MM" append ":00"
    const needsSeconds = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value);
    const v = needsSeconds ? value + ":00" : value;
    const d = new Date(v);
    if (Number.isNaN(d.getTime())) {
      // try replacing 'T' by space (fallback)
      const alt = new Date(v.replace("T", " "));
      if (!Number.isNaN(alt.getTime())) return alt;
      return null;
    }
    return d;
  }
  
  // Compute accurate components between now and future
  function computeDateDiffComponents(now, future) {
    if (future <= now) return null;
    // Start from years/months by comparing year/month fields
    let years = future.getFullYear() - now.getFullYear();
    let months = future.getMonth() - now.getMonth();
    let days = future.getDate() - now.getDate();
    let hours = future.getHours() - now.getHours();
    let minutes = future.getMinutes() - now.getMinutes();
    let seconds = future.getSeconds() - now.getSeconds();
    // Normalize negative fields by borrowing from higher units
    if (seconds < 0) {
      seconds += 60;
      minutes -= 1;
    }
    if (minutes < 0) {
      minutes += 60;
      hours -= 1;
    }
    if (hours < 0) {
      hours += 24;
      days -= 1;
    }
    if (days < 0) {
      // borrow days from previous month of 'future'
      const prevMonth = new Date(future.getFullYear(), future.getMonth(), 0); //last day of prev month
      days += prevMonth.getDate();
      months -= 1;
    }
    if (months < 0) {
      months += 12;
      years -= 1;
    }
    return { years, months, days, hours, minutes, seconds };
  }
  // Format display: show only relevant units, pad HH:MM:SS parts
  function formatComponents(c) {
    if (!c) return "";
    const pad = (n) => String(n).padStart(2, "0");
    const parts = [];
    if (c.years && c.years > 0) parts.push(`${c.years}y`);
    if (c.months && c.months > 0) parts.push(`${c.months}m`);
    if (c.days && c.days > 0) parts.push(`${c.days}d`);
    // If no large units, show mm:ss (when hours=0) else HH:MM:SS
    if (!c.years && !c.months && !c.days && c.hours === 0) {
      parts.push(`${pad(c.minutes)}:${pad(c.seconds)}`);
    } else {
      parts.push(`${pad(c.hours)}:${pad(c.minutes)}:${pad(c.seconds)}`);
    }
    return parts.join(" ");
  }
  // Tick function: update once per second
  function tick() {
    try {
      const now = new Date();
      if (!targetDate) return;
      if (targetDate <= now) {
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
        countdownText.textContent = "Countdown expired";
        setMessage("Countdown expired", false);
        startBtn.disabled = true;
        resetBtn.disabled = false;
        return;
      }
      const comp = computeDateDiffComponents(now, targetDate);
      if (!comp) {
        countdownText.textContent = "Enter a future date, please";
        setMessage("Enter a future date, please.");
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
        }
        startBtn.disabled = true;
        resetBtn.disabled = false;
        return;
      }
      countdownText.textContent = formatComponents(comp);
      setMessage("", false);
    } catch (err) {
      console.error("Error in tick():", err);
      setMessage("Unexpected error. See console.");
    }
  }
  // Initialize button states
  startBtn.disabled = true;
  resetBtn.disabled = true;
  // Submit: validate and preview
  submitBtn.addEventListener("click", () => {
    console.log("Submit clicked");
    setMessage("");
    const val = input.value;
    if (!val) {
      setMessage("Please pick a date and time.");
      return;
    }
    const chosen = parseDatetimeLocal(val);
    if (!chosen) {
      setMessage("Invalid date/time format.");
      console.error("parseDatetimeLocal failed for value:", val);
      return;
    }
    const now = new Date();
    if (chosen <= now) {
      targetDate = null;
      countdownText.textContent = "Enter a future date, please";
      setMessage("Enter a future date, please.");
      startBtn.disabled = true;
      resetBtn.disabled = false;
      return;
    }
    targetDate = chosen;
    setMessage("Target accepted. Click Start to begin.", false);
    startBtn.disabled = false;
    resetBtn.disabled = false;
    tick(); // show preview immediately
    console.log("Target date set to", targetDate.toString());
  });
  // Start: begin interval
  startBtn.addEventListener("click", () => {
    console.log("Start clicked");
    if (!targetDate) {
      setMessage("No valid future date selected.");
      return;
    }
    if (timerId) clearInterval(timerId);
    tick(); // immediate update
    timerId = setInterval(tick, 1000);
    setMessage("Running...", false);
    startBtn.disabled = true;
  });
  // Reset: stop timer and clear
  resetBtn.addEventListener("click", () => {
    console.log("Reset clicked");
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
    targetDate = null;
    input.value = "";
    countdownText.textContent = "-- : -- : --";
    setMessage("");
    startBtn.disabled = true;
    resetBtn.disabled = true;
  });
  // allow Enter key to submit from input
  input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") submitBtn.click();
  });
  console.log("Countdown script initialized");
});
