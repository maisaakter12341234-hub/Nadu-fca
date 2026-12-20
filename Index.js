const express = require("express");

function createFCA(config = {}) {
  const app = express();

  app.use(express.json());

  app.get("/", (req, res) => {
    res.json({
      name: "nadim-fca",
      version: "1.0.0",
      status: "running"
    });
  });

  app.get("/health", (req, res) => {
    res.json({ status: "ok" });
  });

  return {
    app,
    config
  };
}

module.exports = createFCA;
