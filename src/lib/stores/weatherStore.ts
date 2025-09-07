import { create } from 'zustand';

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

interface WeatherState {
  weatherData: WeatherData[];
  addWeatherData: (data: WeatherData) => void;
  updateWeatherData: (data: WeatherData) => void;
  deleteWeatherData: (id: string) => void;
}

export const useWeatherStore = create<WeatherState>((set) => ({
  weatherData: [],
  addWeatherData: (data) => set((state) => ({ weatherData: [...state.weatherData, data] })),
  updateWeatherData: (updatedData) =>
    set((state) => ({
      weatherData: state.weatherData.map((data) =>
        data.id === updatedData.id ? updatedData : data
      ),
    })),
  deleteWeatherData: (id) =>
    set((state) => ({ weatherData: state.weatherData.filter((data) => data.id !== id) })),
}));


