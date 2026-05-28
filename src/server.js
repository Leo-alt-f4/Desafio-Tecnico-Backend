const express = require("express");

const licencasRoutes = require("./routes/licencasRoutes");
const resumoRoutes = require("./routes/resumoRoutes");
const { listarLicencas, listarLicencasVencendo, listarLicencasAltas} = require("./services/licencasService");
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
app.get("/licencas", (req, res) => { 
  const filter = req.query
  const result = listarLicencas(filter)

  res.json(result)
});

/*
  Lista licencas acima de 90%
*/
app.get("/licencas/alto-uso", (req, res) => {
  const resultado = listarLicencasAltas();
  return res.json(resultado)
});

/*
  Filtra pelo os que estao vencendo e checa se é positivo
*/
app.get("/licencas/vencendo", (req, res) => {
  const dias = req.query.dias === undefined ? 30 : Number(req.query.dias);

  if (!Number.isInteger(dias) || dias < 0) {
    return res.status(400).json({erro: "O sistema de dias deve ser um numero inteiro positivo"});
  }

  const resultado = listarLicencasVencendo(dias);
  return res.json(resultado);
});

/*
  Faz a filtragem por id
*/
app.get("/licencas/:id", (req, res) => {
  const { id } = req.params; 
  
  // Em vez de buscar puro, pegamos a lista que já vem com o percentual calculado!
  const todasComPercentual = listarLicencas(req.query); 
  const licenca = todasComPercentual.find(l => l.id === Number(id));
  
  if (!licenca){
    return res.status(404).json({erro: "Rota nao encontrada"});
  }
  return res.json(licenca); 
})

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