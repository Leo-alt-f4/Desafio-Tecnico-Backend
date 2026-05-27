const express = require("express");

const {
  buscarLicencaPorId,
  listarLicencas,
  listarLicencasVencendo,
} = require("../services/licencasService");

const router = express.Router();

router.get("/vencendo", (req, res) => {
  const dias = req.query.dias === undefined ? 30 : Number(req.query.dias);

  if (!Number.isInteger(dias) || dias < 0) {
    return res.status(400).json({
      erro: "Parametro dias deve ser um numero inteiro maior ou igual a zero",
    });
  }

  const resultado = listarLicencasVencendo(dias);
  return res.json(resultado);
});

router.get("/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      erro: "ID invalido",
    });
  }

  const licenca = buscarLicencaPorId(id);

  if (!licenca) {
    return res.status(404).json({
      erro: "Licenca nao encontrada",
    });
  }

  return res.json(licenca);
});

router.get("/", (req, res) => {
  const resultado = listarLicencas({
    status: req.query.status,
    produto: req.query.produto,
  });

  return res.json(resultado);
});

module.exports = router;
