// ========================================
// APP - CONFIGURAÇÃO DA APLICAÇÃO (CS THEME)
// ========================================

import express from "express";
import weaponRoutes from "./routes/weaponRoutes.js";

const app = express();

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rota base / status
app.get("/", (req, res) => {
  res.json({
    mensagem: "Counter Strike Arsenal API rodando perfeitamente!",
    versao: "1.0",
    arquitetura: "MVC"
  });
});

// Registrar rotas de armas
app.use(weaponRoutes);

// 404 global
app.use((req, res) => {
  res.status(404).json({
    erro: "Rota não encontrada",
    metodo: req.method,
    url: req.url
  });
});

export default app;
