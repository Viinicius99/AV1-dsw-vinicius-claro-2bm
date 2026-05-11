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
