import axios from "axios";

import { config } from "@/config";
import type { weatherReasponse, weatherReequest } from "@/types/weather";

class WeatherService {
  public async getWeather({ city }: weatherReequest): Promise<weatherReasponse> {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${config.WEATHER_API_KEY}&units=metric&lang=ua`;

    const { data } = await axios.get(url);

    const {
      name,
      main: { temp, humidity },
      weather,
      wind: { speed },
    } = data;

    return {
      city: name,
      temperature: temp,
      weather: weather[0].description,
      humidity,
      windSpeed: speed,
      icon: weather[0].icon,
    };
  }
}

export const weatherService = new WeatherService();
