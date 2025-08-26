import express from "express";

import { weatherController } from "@/controller/weatherController";
import { validateRequest } from "@/middlewares/validRequest";
import { cityQuerySchema } from "@/validation/city";

const router = express.Router();

router.get("/weather", validateRequest({ query: cityQuerySchema }), weatherController.getWeather);

export default router;
