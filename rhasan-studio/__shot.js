const { execSync } = require("child_process");
const CHROME = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const out = process.argv[2] || "shot.png";
const url = process.argv[3] || "http://localhost:3000/dashboard";
const args = [
  "--headless=new",
  "--no-sandbox",
  "--disable-gpu",
  "--disable-dev-shm-usage",
  "--window-size=1440,900",
  "--virtual-time-budget=3000",
  "--screenshot=" + out,
  url,
];
const cmd = '"' + CHROME + '" ' + args.map((a) => "'" + a + "'").join(" ");
const r = execSync(cmd, { encoding: "utf8", timeout: 30000 });
console.log("OUT:", r.slice(0, 300));
console.log("EXIT ok");