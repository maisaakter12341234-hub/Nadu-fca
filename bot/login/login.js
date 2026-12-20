const fs = require("fs");

function startBot() {
  console.log("━━━━━━━━━━━━━━━━━━━━");
  console.log("       NADU BOT");
  console.log("━━━━━━━━━━━━━━━━━━━━");

  console.log("[INFO] Starting bot...");

  try {
    if (!fs.existsSync("./account.txt")) {
      console.log("[ERROR] account.txt not found!");
      return;
    }

    console.log("[INFO] account.txt found.");
    console.log("[INFO] Checking bot configuration...");

    const config = require("./config.json");

    console.log("[INFO] Prefix:", config.prefix);
    console.log("[INFO] Startup check complete.");
  } catch (err) {
    console.error("[ERROR]", err.message);
  }
}

startBot();
