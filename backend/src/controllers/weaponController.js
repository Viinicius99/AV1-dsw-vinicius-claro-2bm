// ========================================
// CONTROLLER - WEAPON
// ========================================

import * as WeaponModel from "../models/weaponModel.js";

export async function listarWeapons(req, res) {
  const weapons = await WeaponModel.listarWeapons();
  res.json(weapons);
}

export async function buscarWeapon(req, res) {
  const idNumero = Number(req.params.id);
  if (Number.isNaN(idNumero)) return res.status(400).json({ erro: "ID inválido" });
  
  const weapon = await WeaponModel.buscarWeaponPorId(idNumero);
  if (!weapon) return res.status(404).json({ erro: "Arma não encontrada no arsenal" });
  
  res.json(weapon);
}

export async function criarWeapon(req, res) {
  // 1. Verifica se o que foi recebido é uma lista (Array = colchetes)
  if (Array.isArray(req.body)) {
    // 2. Limita para no máximo 10 armas
    if (req.body.length > 10) {
      return res.status(400).json({ erro: "Você só pode enviar até 10 armas por requisição." });
    }

    // 3. Valida se todas as armas da lista possuem os dados obrigatórios
    for (const arma of req.body) {
      if (!arma.name || !arma.category || arma.damage === undefined || arma.price === undefined) {
        return res.status(400).json({ erro: "Todas as armas na lista devem ter name, category, damage e price." });
      }
    }

    // 4. Salva a lista no banco de dados e retorna sucesso
    const resultado = await WeaponModel.criarVariasWeapons(req.body);
    return res.status(201).json({ 
      mensagem: `${resultado.count} armas adicionadas ao arsenal com sucesso!` 
    });
  }

  // ============================================
  // Comportamento original para apenas UMA arma
  // ============================================
  const { name, category, damage, price } = req.body;
  if (!name || !category || damage === undefined || price === undefined) {
    return res.status(400).json({ erro: "Informe name, category, damage e price para a arma." });
  }

  const novaWeapon = await WeaponModel.criarWeapon(name, category, damage, price);
  res.status(201).json({ mensagem: "Arma adicionada ao arsenal com sucesso!", weapon: novaWeapon });
}

export async function atualizarWeapon(req, res) {
  const idNumero = Number(req.params.id);
  if (Number.isNaN(idNumero)) return res.status(400).json({ erro: "ID inválido" });

  const { name, category, damage, price } = req.body;
  const weaponAtualizada = await WeaponModel.atualizarWeapon(idNumero, { name, category, damage, price });
  
  if (!weaponAtualizada) return res.status(404).json({ erro: "Arma não encontrada" });
  res.json({ mensagem: "Arma modificada com sucesso!", weapon: weaponAtualizada });
}

export async function excluirWeapon(req, res) {
  const idNumero = Number(req.params.id);
  if (Number.isNaN(idNumero)) return res.status(400).json({ erro: "ID inválido" });

  const weaponRemovida = await WeaponModel.excluirWeapon(idNumero);
  if (!weaponRemovida) return res.status(404).json({ erro: "Arma não encontrada" });
  
  res.json({ mensagem: "Arma excluída do arsenal com sucesso!", weapon: weaponRemovida });
}
