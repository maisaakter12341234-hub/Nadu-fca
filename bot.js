const createFCA = require("./fca");

const fca = createFCA({
  name: "nadim-fca",
  version: "1.0.0"
});

const PORT = process.env.PORT || 3000;

fca.app.listen(PORT, () => {
  console.log("NADIM-FCA Bot Started!");
});
