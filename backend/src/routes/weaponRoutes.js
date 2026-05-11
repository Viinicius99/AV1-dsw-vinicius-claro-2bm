// ========================================
// ROUTES - WEAPON (COUNTER STRIKE)
// ========================================

import express from "express";
import * as WeaponController from "../controllers/weaponController.js";

const router = express.Router();

/**
 * GET /weapons
 * - Lista todas as armas do CS
 */
router.get("/weapons", WeaponController.listarWeapons);

/**
 * GET /weapons/:id
 * - Obtém os detalhes de uma arma específica
 */
router.get("/weapons/:id", WeaponController.buscarWeapon);

/**
 * POST /weapons
 * - Adiciona uma nova arma no arsenal
 */
router.post("/weapons", WeaponController.criarWeapon);

/**
 * PUT /weapons/:id
 * - Atualiza parcialmente os atributos da arma (nerf/buff)
 */
router.put("/weapons/:id", WeaponController.atualizarWeapon);

/**
 * DELETE /weapons/:id
 * - Remove a arma do arsenal
 */
router.delete("/weapons/:id", WeaponController.excluirWeapon);

export default router;
