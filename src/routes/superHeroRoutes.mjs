// Rutas API para superhéroes
import express from 'express';
import {
    obtenerSuperheroePorIdController,
    obtenerTodosLosSuperheroesController,
    buscarSuperheroesPorAtributoController,
    obtenerSuperheroesMayoresDe30Controller,
    obtenerSuperheroesPorPoderesController,
    crearNuevoSuperheroeController,
    actualizarSuperheroeController,
    eliminarSuperheroePorIdController,
    eliminarSuperheroePorNombreController
} from '../controllers/superheroesController.mjs';
import { SuperHeroesvalidationRules } from '../middlewares/validationRules.mjs';
import { handleValidationErrors } from '../middlewares/errorMiddleware.mjs';

const router = express.Router();

// Rutas para obtener (Read) los datos de los superheroes
router.get('/heroes', obtenerTodosLosSuperheroesController);

router.get('/heroes/id/:id', obtenerSuperheroePorIdController);
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);
router.get('/heroes/mayores-30', obtenerSuperheroesMayoresDe30Controller);
router.get('/heroes/buscar/poderes/:valor', obtenerSuperheroesPorPoderesController);

// Sprint 3 - Tp2: Validaciones agregadas a las rutas para actualizar y eliminar heroes

router.post('/heroes/crear', SuperHeroesvalidationRules(), handleValidationErrors, crearNuevoSuperheroeController);
router.put('/heroes/actualizar/:id', SuperHeroesvalidationRules(), handleValidationErrors, actualizarSuperheroeController);
router.delete('/heroes/eliminar/id/:id', eliminarSuperheroePorIdController);
router.delete('/heroes/eliminar/nombre/:nombre', eliminarSuperheroePorNombreController);

export default router;