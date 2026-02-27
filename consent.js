document.getElementById("agree").onclick = () => {
  chrome.runtime.sendMessage({ type: "SET_CONSENT" }, () => {
    location.reload();
  });
};