import { landingPage, predict, results } from "../controller/controller.js";
import express from 'express'
const router = express.Router();
router.get('/',landingPage);
router.post('/predict',predict);
router.get('/results',results);
export default router;
