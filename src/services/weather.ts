import { useWeatherStore } from "@/lib/stores/weatherStore";

interface WeatherData {
  id: string;
  address: string;
  current: {
    condition: string;
    temp: number;
    feelsLike: number;
    wind: number;
    humidity: number;
    uv: number;
    precipitation: number;
  };
  forecast: {
    date: string;
    condition: string;
    temp: number;
  }[];
}

export const weatherService = {
  getWeather: async (address: string): Promise<WeatherData | undefined> => {
    // Mock data for now
    const mockData: WeatherData = {
      id: address,
      address: address,
      current: {
        condition: "Sunny",
        temp: 25,
        feelsLike: 26,
        wind: 10,
        humidity: 60,
        uv: 5,
        precipitation: 0,
      },
      forecast: [
        { date: "2025-09-07", condition: "Sunny", temp: 27 },
        { date: "2025-09-08", condition: "Partly Cloudy", temp: 24 },
        { date: "2025-09-09", condition: "Rainy", temp: 20 },
      ],
    };
    useWeatherStore.getState().addWeatherData(mockData);
    return mockData;
  },
};


