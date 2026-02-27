console.log("Student Buddy background loaded");

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log("BACKGROUND RECEIVED:", message);

  if (message.type === "AI_REQUEST") {
    fetch("https://student-buddy-api.onrender.com/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message.payload),
    })
      .then(res => res.json())
      .then(data => {
        console.log("AI RESPONSE:", data);
        sendResponse(data);
      })
      .catch(err => {
        console.error("AI ERROR:", err);
        sendResponse({ recommendations: [] });
      });

    return true; // important for async
  }

  if (message.type === "FETCH_RECOMMENDATIONS") {

    fetch("https://student-buddy-api.onrender.com/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message.payload)
    })
      .then(res => res.json())
      .then(data => sendResponse(data))
      .catch(err => {
        console.error("Background Fetch Error:", err);
        sendResponse({ recommendations: [] });
      });

    return true; // IMPORTANT (async response)
  }
});
