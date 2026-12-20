module.exports = {
  config: {
    name: "ping",
    aliases: ["p"],
    version: "1.0.0",
    author: "NADU",
    countDown: 3,
    role: 0,
    shortDescription: "Check bot response speed",
    category: "utility",
    guide: "{pn}"
  },

  onStart: async function ({ api, event }) {
    const start = Date.now();

    api.sendMessage("🏓 Pinging...", event.threadID, (err, info) => {
      if (err) return;

      const ping = Date.now() - start;

      api.editMessage(
        `🏓 Pong!\n\n⚡ Speed: ${ping}ms\n🤖 Bot: NADU\n✅ Status: Online`,
        info.messageID
      );
    });
  }
};
