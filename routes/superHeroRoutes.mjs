import express from "express"

import {
  obtenerTodosLosSuperheroesController,
  agregarSuperheroeController,
  actualizarPorIdSuperheroeController,
  eliminarDevolverSuperHeroePorIdController,
  formularioAgregarSuperheroesController,
  formularioActualizarSuperheroesController,
  mostrarInicioController
} from "../controllers/superheroesController.mjs"

import { registerValidationRules } from "./validationRules.mjs"
import { handleValidatorErrors } from "./errorMiddleware.mjs"

const router = express.Router()

// 👉 Página inicial: funciona en "/" y en "/inicio"
router.get("/", mostrarInicioController)

router.get("/heroes", obtenerTodosLosSuperheroesController)
router.get("/heroes/formularioAgregar", formularioAgregarSuperheroesController)
router.get("/heroes/:id/formularioActualizar", formularioActualizarSuperheroesController)

router.post("/heroes/agregar",
  registerValidationRules(),
  handleValidatorErrors,
  agregarSuperheroeController
)

router.put("/heroes/:id/editar", actualizarPorIdSuperheroeController)

router.delete("/heroes/delete/id/:id", eliminarDevolverSuperHeroePorIdController)

export default router
