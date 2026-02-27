(() => {
  if (document.getElementById("student-buddy-root")) return;

  checkConsentAndInit();
  function checkConsentAndInit() {

  const hostname = location.hostname;

  let site = "Unknown";
  if (hostname.includes("youtube.com")) site = "YouTube";
  else if (hostname.includes("coursera.org")) site = "Coursera";
  else if (hostname.includes("leetcode.com")) site = "LeetCode";
  else if (hostname.includes("hackerrank.com")) site = "HackerRank";
  else if (hostname.includes("udemy.com")) site = "Udemy";

  const consentKey = `sb_consent_${site}`;
  const consentGiven = localStorage.getItem(consentKey);

  if (consentGiven === "true") {
    initializeStudentBuddy();
  } else {
    showConsentModal(site);
  }
}

  function showConsentModal(site) {
    const overlay = document.createElement("div");
    overlay.style = `
      position:fixed; inset:0; background:rgba(0,0,0,0.45);
      display:flex; align-items:center; justify-content:center;
      z-index:2147483647; font-family:Inter,Arial;
    `;

    overlay.innerHTML = `
      <div style="width:420px;background:white;border-radius:20px;
                  padding:30px;box-shadow:0 25px 60px rgba(0,0,0,0.25);
                  text-align:center;">
        <div style="font-size:40px;margin-bottom:15px;">🛡️</div>
        <h2>Student Buddy</h2>
        <p style="font-size:14px;color:#555;margin:15px 0;">
          Allow Student Buddy to analyze educational content and provide smart recommendations.
        </p>
        <label style="display:flex;gap:8px;align-items:center;
                      justify-content:center;margin-bottom:20px;">
          <input type="checkbox" id="sb-consent-check"/>
          I agree
        </label>
        <button id="sb-consent-btn"
          style="width:100%;padding:12px;border-radius:12px;
                 border:none;background:#6366f1;color:white;
                 font-weight:600;cursor:pointer;opacity:0.6;"
          disabled>
          Allow & Continue
        </button>
      </div>
    `;

    document.body.appendChild(overlay);

    const checkbox = overlay.querySelector("#sb-consent-check");
    const button = overlay.querySelector("#sb-consent-btn");

    checkbox.addEventListener("change", () => {
      button.disabled = !checkbox.checked;
      button.style.opacity = checkbox.checked ? "1" : "0.6";
    });

    button.addEventListener("click", () => {

  const consentKey = `sb_consent_${site}`;
  localStorage.setItem(consentKey, "true");

  overlay.remove();
  initializeStudentBuddy();
});
    }

  function initializeStudentBuddy() {
    // ===========================
// USER ID GENERATION (Persistent)
// ===========================

let userId = localStorage.getItem("sb_user_id");

if (!userId) {
  userId = crypto.randomUUID();
  localStorage.setItem("sb_user_id", userId);
}

    let site = "Unknown";
    const h = location.hostname;
    if (h.includes("youtube.com")) site = "YouTube";
    else if (h.includes("coursera.org")) site = "Coursera";
    else if (h.includes("leetcode.com")) site = "LeetCode";
    else if (h.includes("hackerrank.com")) site = "HackerRank";
    else if (h.includes("udemy.com")) site = "Udemy";
  
  function extractYouTubeContext() {
  const url = new URL(window.location.href);

  if (url.pathname === "/results") {
    return {
      type: "search",
      topic: url.searchParams.get("search_query") || "",
    };
  }

  if (url.pathname === "/watch") {
    const title = document.querySelector("h1")?.innerText || "";
    return { type: "video", topic: title };
  }

  return { type: "browse", topic: "" };
}

    /* ===========================
       LEETCODE FIXED EXTRACTION
    =========================== */

  function extractLeetCodeContext() {

  const url = window.location.href;

  if (!url.includes("/problems/")) {
    return { type: "browse", topic: "" };
  }

  // ✅ Extract title from URL (100% reliable)
  const slugMatch = url.match(/problems\/([^\/]+)/);
  let title = "";

  if (slugMatch && slugMatch[1]) {
    title = slugMatch[1]
      .replace(/-/g, " ")
      .replace(/\b\w/g, c => c.toUpperCase());
  }

  // ✅ Extract difficulty from page text
  const difficulty =
    Array.from(document.querySelectorAll("span, div"))
      .map(el => el.innerText?.trim())
      .find(text => ["Easy", "Medium", "Hard"].includes(text)) || "";

  // ✅ Extract description
  const description =
    document.querySelector('[data-track-load="description_content"]')
      ?.innerText || "";

  console.log("LeetCode Extracted:", { title, difficulty });

  return {
    type: "problem",
    topic: title,
    difficulty,
    description
  };
}
function extractHackerRankContext() {

  const url = window.location.href;

  if (!url.includes("/challenges/")) {
    return { type: "browse", topic: "" };
  }

  // Title
  const title =
    document.querySelector("h1")?.innerText ||
    document.querySelector('[data-analytics="ChallengeHeader"] h1')?.innerText ||
    "";

  // Difficulty (HackerRank usually shows it near header)
  const difficulty =
    Array.from(document.querySelectorAll("span, div"))
      .map(el => el.innerText?.trim())
      .find(text => ["Easy", "Medium", "Hard"].includes(text)) || "";

  // Description
  const description =
    document.querySelector(".challenge-body-html")?.innerText || "";

  console.log("HackerRank Extracted:", { title, difficulty });

  return {
    type: "problem",
    topic: title,
    difficulty,
    description
  };
}
function extractCourseraContext() {
  const url = new URL(window.location.href);
  const path = url.pathname;

  // Search
  if (path.includes("/search")) {
    return {
      type: "search",
      topic: url.searchParams.get("query") || ""
    };
  }

  // Course
  if (path.includes("/learn/")) {
    const slug = path.split("/learn/")[1]?.split("/")[0];
    const title = slug
      ?.replace(/-/g, " ")
      ?.replace(/\b\w/g, c => c.toUpperCase());

    return { type: "course", topic: title || "" };
  }

  // Specialization
  if (path.includes("/specializations/")) {
    const slug = path.split("/specializations/")[1]?.split("/")[0];
    const title = slug
      ?.replace(/-/g, " ")
      ?.replace(/\b\w/g, c => c.toUpperCase());

    return { type: "specialization", topic: title || "" };
  }

  // 🔥 Learning Path (YOUR CASE)
  if (path.includes("/learning-path/")) {
    const slug = path.split("/learning-path/")[1]?.split("/")[0];
    const title = slug
      ?.replace(/-/g, " ")
      ?.replace(/\b\w/g, c => c.toUpperCase());

    return { type: "learning_path", topic: title || "" };
  }

  // Program page
  if (path.includes("/programs/")) {
    const slug = path.split("/programs/")[1]?.split("/")[0];
    const title = slug
      ?.replace(/-/g, " ")
      ?.replace(/\b\w/g, c => c.toUpperCase());

    return { type: "program", topic: title || "" };
  }

  return { type: "browse", topic: "" };
}
function extractUdemyContext() {

  const url = new URL(window.location.href);

  // Course page
  if (url.pathname.includes("/course/")) {

    const title =
      document.querySelector("h1")?.innerText || "";

    const description =
      document.querySelector('[data-purpose="lead-headline"]')
        ?.innerText || "";

    return {
      type: "course",
      topic: title,
      description
    };
  }

  // Search page
  if (url.pathname.includes("/courses/search/")) {
    return {
      type: "search",
      topic: url.searchParams.get("q") || ""
    };
  }

  return { type: "browse", topic: "" };
}

    /* ===========================
       MEMORY (UNCHANGED)
    =========================== */

    // ===========================
// PRODUCTION MEMORY ENGINE
// ===========================

function updateLearningHistory(topic) {
  if (!topic) return;

  const raw = localStorage.getItem("sb_weighted_profile");
  let profile = raw ? JSON.parse(raw) : {};

  const normalized = topic.toLowerCase().trim();

  profile[normalized] = (profile[normalized] || 0) + 1;

  localStorage.setItem("sb_weighted_profile", JSON.stringify(profile));
}

function getLearningProfile() {
  const raw = localStorage.getItem("sb_weighted_profile");
  return raw ? JSON.parse(raw) : {};
}
    /* ===========================
       FIXED BACKEND CALL (via background)
    =========================== */

    function getAIRecommendations(ctx) {

      return new Promise((resolve) => {

        updateLearningHistory(ctx.topic);

        chrome.runtime.sendMessage(
          {
            type: "FETCH_RECOMMENDATIONS",
            payload: {
           userId: userId,
          platform: site,
          activity_type: ctx.type,
          topic: ctx.topic,
          difficulty: ctx.difficulty || "",
          description: ctx.description || "",
          history: getLearningProfile(),
            }
          },
          (response) => {
            if (!response) {
              resolve([]);
              return;
            }

             if (response.recommendations) {
             resolve(response.recommendations);
            } else if (response.similar_problems) {
            resolve(response.similar_problems);
            } else {
            resolve([]);
        }
          }
        );
      });
    }

    /* ===========================
       UI (UNCHANGED)
    =========================== */

    const root = document.createElement("div");
    root.id = "student-buddy-root";
    root.style = `
      position:fixed; bottom:25px; right:25px;
      width:380px; height:480px;
      background:white; border-radius:22px;
      box-shadow:0 25px 60px rgba(0,0,0,0.25);
      z-index:2147483647;
      display:flex; flex-direction:column;
      font-family:Inter,Arial;
    `;

    root.innerHTML = `
      <div style="background:linear-gradient(135deg,#6366f1,#ec4899);
            color:white;padding:16px;font-weight:600;
            position:relative;">
        🎓 Student Buddy
        <div style="font-size:12px;">Active on ${site}</div>
        <div id="sb-close"
             style="position:absolute;right:16px;top:16px;
                    cursor:pointer;font-size:16px;">✖</div>
      </div>

      <div style="flex:1;padding:16px;overflow:auto;background:#f9fafb;">
        <div id="sb-context"
     style="background:white;
            padding:12px;
            border-radius:14px;
            margin-bottom:15px;
            box-shadow:0 5px 15px rgba(0,0,0,0.1);
            color:#111827;
            font-weight:500;">
</div>
        <div id="sb-recs"></div>
      </div>
    `;

    document.body.appendChild(root);

    document.getElementById("sb-close").onclick = () => {
      root.remove();
    };
  
  function extractYouTubeContext() {
  const url = new URL(window.location.href);

  if (url.pathname === "/results") {
    localStorage.removeItem("sb_youtube_completed");
    return {
      type: "search",
      topic: url.searchParams.get("search_query") || "",
    };
  }

  if (url.pathname === "/watch") {
    const title = document.querySelector("h1")?.innerText || "";
    return { type: "video", topic: title };
  }

  return { type: "browse", topic: "" };
}

  async function updateContext() {

  let ctx = null;

  if (site === "LeetCode") ctx = extractLeetCodeContext();
  if (site === "YouTube") ctx = extractYouTubeContext();
  if (site === "Coursera") ctx = extractCourseraContext();
  if (site === "HackerRank") ctx = extractHackerRankContext();
  if (site === "Udemy") ctx = extractUdemyContext();

  if (!ctx) return;

 const contextBox = document.getElementById("sb-context");
 if (site === "YouTube") {
  const completed = localStorage.getItem("sb_youtube_completed");
  if (completed === "true") {
    console.log("YouTube recommendation already completed.");
    return;
  }
}

if (site === "LeetCode") {

  if (ctx.type === "problem") {

    const titleText = ctx.topic || "LeetCode Problem";

    contextBox.innerText = `You're solving: ${titleText}`;

  } else {

    contextBox.innerText = "HI! I'm ur LeetCode Buddy 👋";
  }
}
if (site === "HackerRank") {

  if (ctx.type === "problem" && ctx.topic) {
    contextBox.innerText = `You're solving: ${ctx.topic}`;
  } else {
    contextBox.innerText = "Browsing HackerRank 👋";
  }
}

if (site === "YouTube") {
  if (ctx.type === "search" && ctx.topic) {
    contextBox.innerText = `You're learning: ${ctx.topic}`;
  } else if (ctx.type === "video" && ctx.topic) {
    contextBox.innerText = `Watching: ${ctx.topic}`;
  } else {
    contextBox.innerText = "HI!Explore educational content 👋";
  }
}
if (site === "Coursera") {

  if (ctx.topic) {

    if (ctx.type === "learning_path") {
      contextBox.innerText = `Learning Path: ${ctx.topic}`;
    }

    else if (ctx.type === "course") {
      contextBox.innerText = `You're learning: ${ctx.topic}`;
    }

    else if (ctx.type === "specialization") {
      contextBox.innerText = `Specialization: ${ctx.topic}`;
    }

    else if (ctx.type === "program") {
      contextBox.innerText = `Program: ${ctx.topic}`;
    }

    else if (ctx.type === "search") {
      contextBox.innerText = `Searching: ${ctx.topic}`;
    }

  } else {
    contextBox.innerText = " HII! Explore courses 👋";
  }
}
if (site === "Udemy") {

  if (ctx.type === "course" && ctx.topic) {
    contextBox.innerText = "You're learning: " + ctx.topic;
  }

  else if (ctx.type === "search" && ctx.topic) {
    contextBox.innerText = "Searching Udemy: " + ctx.topic;
  }

  else {
    contextBox.innerText = "Explore Udemy courses 👋";
  }
}

  const data = await getAIRecommendations(ctx);

  const recContainer = document.getElementById("sb-recs");
  recContainer.innerHTML = "";

  const recs = data || [];

  if (!recs.length) {
    if (!data.recommendations || data.recommendations.length === 0) {
  recContainer.innerHTML = `
    <div class="sb-empty">
      No recommendations available right now.
    </div>
  `;
  return;
}
  }

  recContainer.innerHTML = recs.map(r =>`
    <div style="margin-bottom:12px;">
<a href="${r.url || '#'}" target="_blank"
   class="sb-rec-link"
            style="text-decoration:none;background:white;
                padding:12px;border-radius:14px;
                display:block;box-shadow:0 4px 14px rgba(0,0,0,0.08);
                color:#6366f1;font-weight:500;">
        ${r.title}
        <div style="font-size:12px;color:#666;margin-top:4px;white-space:pre-wrap;">
          ${r.description || r.reason || ""}
        </div>
      </a>
    </div>
  `).join("");
  document.querySelectorAll(".sb-rec-link").forEach(link => {
  link.addEventListener("click", () => {
    localStorage.setItem("sb_youtube_completed", "true");
  });
});
}

    updateContext();

    let lastUrl = location.href;
    new MutationObserver(() => {
      if (location.href !== lastUrl) {
        lastUrl = location.href;
        setTimeout(() => {
  if (Date.now() - (window.lastSBCall || 0) > 5000) {
    window.lastSBCall = Date.now();
    updateContext();
  }
}, 2000);
      }
    }).observe(document, { subtree: true, childList: true });
  }
})();