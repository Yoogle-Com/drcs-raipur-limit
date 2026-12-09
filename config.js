// DRCS Raipur Office - Daily Procurement Limit Enhancement Portal Config
window.DRCS_CONFIG = {
  OFFICE_NAME_HI: "कार्यालय उप पंजीयक, सहकारी संस्थाएं, जिला रायपुर (छ.ग.)",
  OFFICE_NAME_EN: "DRCS Raipur Office",
  SEASON_TITLE: "खरीफ विपणन वर्ष 2026-27 • दैनिक धान खरीदी लिमिट वृद्धि (Per Day Limit) प्रपत्र",
  CUTOFF_DATE_LABEL: "14 दिसम्बर 2026",
  END_DATE_LABEL: "15 जनवरी 2027",
  DEFAULT_WORKING_DAYS: 27,
  // नया Google Sheet बनाने के बाद उसका Web App URL यहाँ पेस्ट करें (या ⚙️ बटन से जोड़ें):
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycby0T63AL2EA8yFG2Fe5RGnRqtmxbZI8RSDDR0TqJyGjIgNpNCaFdEzSv2N8zFwduTk/exec"
};

window.getAppsScriptUrl = function () {
  const saved = localStorage.getItem("drcs_raipur_limit_apps_script_url");
  return (saved && saved.trim()) || window.DRCS_CONFIG.APPS_SCRIPT_URL || "";
};

window.setAppsScriptUrl = function (url) {
  localStorage.setItem("drcs_raipur_limit_apps_script_url", (url || "").trim());
};
