const fs = require("fs");
const path = require("path");

const commands = new Map();

function loadCommands() {
  const files = fs.readdirSync(__dirname)
    .filter(file => file.endsWith(".js") && file !== "index.js");

  for (const file of files) {
    const command = require(path.join(__dirname, file));

    if (command.name && typeof command.execute === "function") {
      commands.set(command.name, command);
    }
  }

  console.log(`Loaded ${commands.size} commands`);
}

module.exports = {
  commands,
  loadCommands
};
