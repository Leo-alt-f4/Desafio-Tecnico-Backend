const express = require("express");

const { gerarResumo } = require("../services/licencasService");

const router = express.Router();

router.get("/", (req, res) => {
  const resumo = gerarResumo();
  return res.json(resumo);
});

module.exports = router;
