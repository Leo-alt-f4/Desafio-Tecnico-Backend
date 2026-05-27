const express = require("express");

const licencasRoutes = require("./routes/licencasRoutes");
const resumoRoutes = require("./routes/resumoRoutes");
const { listarLicencas, buscarLicencaPorId } = require("./services/licencasService");
const router = require("./routes/licencasRoutes");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
  });
});


/*
  Faz a listagem de licencas, ele utiliza o sistema mencionado na licencasService
  /licencas?status=ativa&produto=VMS Pro
*/
app.use("/licencas", licencasRoutes);
app.get("/licencas", (req, res) => { 
  const filter = req.query;
  const result = listarLicencas(filter);

  res.json(result);
});

/*
  Faz a filtragem por id
  /licencas/1
*/
router.get(":id", (req, res) => {
  const id = req.params;
  const licenca = buscarLicencaPorId(id);
  
  if (!licenca){
    return res.status(404).json({erro: "Rota nao encontrada"});
  }
})

app.use("/resumo", resumoRoutes);

app.use((req, res) => {
  res.status(404).json({
    erro: "Rota nao encontrada",
  });
});

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`);
});
