import { Router } from "express";
import express from "express"
import { createGame } from "../controller/controller.js";
import { getGame } from "../controller/controller.js";
import { reinforce } from "../controller/controller.js";
import { attack } from "../controller/controller.js";
import { move } from "../controller/controller.js";
import { endTurn } from "../controller/controller.js";

const router = express.Router()

router.post('/games',createGame)

router.get('/games/:id',getGame)

router.post('/games/:id/reinforce',reinforce)

router.post('/games/:id/attack',attack)

router.post('/games/:id/move',move)

router.post('/games/:id/end-turn',endTurn)

export default router