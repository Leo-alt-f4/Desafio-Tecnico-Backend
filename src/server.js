const express = require("express");

const licencasRoutes = require("./routes/licencasRoutes");
const resumoRoutes = require("./routes/resumoRoutes");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
  });
});

app.use("/licencas", licencasRoutes);
app.use("/resumo", resumoRoutes);

app.use((req, res) => {
  res.status(404).json({
    erro: "Rota nao encontrada",
  });
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});
