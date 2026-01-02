const express = require("express");
const app = express();

app.use(express.json());

app.post("/ifood/webhook", (req, res) => {
  console.log("Webhook recebido:", req.body);
  res.status(200).send("ok");
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Servidor rodando na porta", port);
});
