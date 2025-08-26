import type { NextFunction, Request, Response } from "express";
import { BadRequest } from "http-errors";

import { weatherService } from "@/service/weatherService";

class WeatherController {
  public async getWeather(req: Request, res: Response, next: NextFunction) {
    try {
      const city = req.query.city as string;

      if (!city) {
        throw new BadRequest("City is required");
      }

      const weather = await weatherService.getWeather({ city });
      res.status(200).json(weather);
    } catch (error) {
      next(error);
    }
  }
}
export const weatherController = new WeatherController();
