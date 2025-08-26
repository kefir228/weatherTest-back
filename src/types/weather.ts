export interface weatherReequest {
  city: string;
}

export interface weatherReasponse extends weatherReequest {
  temperature: number;
  weather: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}
