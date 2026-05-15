// ========================================
// MODEL - WEAPON (COUNTER STRIKE)
// ========================================

import { prisma } from "../config/prisma.js";

// Lista todas as armas
export async function listarWeapons() {
  return await prisma.weapon.findMany({ orderBy: { id: "asc" } });
}

// Busca uma arma pelo ID
export async function buscarWeaponPorId(id) {
  return await prisma.weapon.findUnique({ where: { id } });
}

// Cria uma nova arma
export async function criarWeapon(name, category, damage, price) {
  return await prisma.weapon.create({
    data: {
      name: name.trim(),
      category: category.trim(),
      damage: Number(damage),
      price: Number(price)
    }
  });
}

// Cria várias armas de uma vez (Array)
export async function criarVariasWeapons(weaponsArray) {
  return await prisma.weapon.createMany({
    data: weaponsArray.map(arma => ({
      name: arma.name.trim(),
      category: arma.category.trim(),
      damage: Number(arma.damage),
      price: Number(arma.price)
    }))
  });
}

// Atualiza parcialmente uma arma
export async function atualizarWeapon(id, { name, category, damage, price }) {
  const data = {};
  if (name !== undefined) data.name = name.trim();
  if (category !== undefined) data.category = category.trim();
  if (damage !== undefined) data.damage = Number(damage);
  if (price !== undefined) data.price = Number(price);

  try {
    return await prisma.weapon.update({
      where: { id },
      data
    });
  } catch (error) {
    if (error?.code === "P2025") return null;
    throw error;
  }
}

// Exclui uma arma
export async function excluirWeapon(id) {
  try {
    return await prisma.weapon.delete({ where: { id } });
  } catch (error) {
    if (error?.code === "P2025") return null;
    throw error;
  }
}
