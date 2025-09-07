'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, CloudRain, Sun, Wind, Thermometer, Droplets } from 'lucide-react';

interface WeatherData {
  current: {
    temperature: number;
    condition: string;
    humidity: number;
    windSpeed: number;
    precipitation: number;
    icon: string;
  };
  forecast: Array<{
    day: string;
    high: number;
    low: number;
    condition: string;
    icon: string;
    precipitation: number;
  }>;
}

interface WeatherWidgetProps {
  location?: string;
  compact?: boolean;
}

export default function WeatherWidget({ location = "São Paulo, SP", compact = false }: WeatherWidgetProps) {
  const [weather, setWeather] = useState<WeatherData>({
    current: {
      temperature: 25,
      condition: 'Ensolarado',
      humidity: 65,
      windSpeed: 15,
      precipitation: 0,
      icon: 'sun',
    },
    forecast: [
      { day: 'Dom', high: 27, low: 18, condition: 'Ensolarado', icon: 'sun', precipitation: 0 },
      { day: 'Seg', high: 24, low: 16, condition: 'Parcialmente Nublado', icon: 'cloud', precipitation: 10 },
      { day: 'Ter', high: 22, low: 15, condition: 'Chuva', icon: 'rain', precipitation: 80 },
      { day: 'Qua', high: 26, low: 17, condition: 'Ensolarado', icon: 'sun', precipitation: 5 },
      { day: 'Qui', high: 28, low: 19, condition: 'Ensolarado', icon: 'sun', precipitation: 0 },
      { day: 'Sex', high: 25, low: 18, condition: 'Nublado', icon: 'cloud', precipitation: 20 },
      { day: 'Sáb', high: 23, low: 16, condition: 'Chuva Leve', icon: 'rain', precipitation: 60 },
    ],
  });

  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simular atualizações periódicas do clima
  useEffect(() => {
    const interval = setInterval(() => {
      setWeather(prev => ({
        ...prev,
        current: {
          ...prev.current,
          temperature: prev.current.temperature + (Math.random() - 0.5) * 2,
          windSpeed: Math.max(0, prev.current.windSpeed + (Math.random() - 0.5) * 5),
        }
      }));
      setLastUpdate(new Date());
    }, 60000); // Atualizar a cada minuto

    return () => clearInterval(interval);
  }, []);

  const getWeatherIcon = (iconType: string, size: number = 24) => {
    const iconProps = { size, className: "text-blue-600" };
    
    switch (iconType) {
      case 'sun':
        return <Sun {...iconProps} className="text-yellow-500" />;
      case 'cloud':
        return <Cloud {...iconProps} className="text-gray-500" />;
      case 'rain':
        return <CloudRain {...iconProps} className="text-blue-600" />;
      default:
        return <Sun {...iconProps} className="text-yellow-500" />;
    }
  };

  const getWorkCondition = () => {
    const { temperature, precipitation, windSpeed } = weather.current;
    
    if (precipitation > 50 || windSpeed > 40) {
      return { status: 'Desfavorável', color: 'text-red-600', bgColor: 'bg-red-50' };
    } else if (precipitation > 20 || windSpeed > 25 || temperature < 10 || temperature > 35) {
      return { status: 'Atenção', color: 'text-yellow-600', bgColor: 'bg-yellow-50' };
    } else {
      return { status: 'Favorável', color: 'text-green-600', bgColor: 'bg-green-50' };
    }
  };

  const workCondition = getWorkCondition();

  if (compact) {
    return (
      <Card className="w-full">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {getWeatherIcon(weather.current.icon, 32)}
              <div>
                <div className="text-2xl font-bold">{Math.round(weather.current.temperature)}°C</div>
                <div className="text-sm text-gray-600">{weather.current.condition}</div>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-sm font-medium ${workCondition.color} ${workCondition.bgColor}`}>
              {workCondition.status}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Clima - {location}</span>
          <div className="text-xs text-gray-500">
            Atualizado: {lastUpdate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Condições Atuais */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex items-center space-x-4">
              {getWeatherIcon(weather.current.icon, 48)}
              <div>
                <div className="text-3xl font-bold">{Math.round(weather.current.temperature)}°C</div>
                <div className="text-gray-600">{weather.current.condition}</div>
              </div>
            </div>
            
            <div className={`p-4 rounded-lg ${workCondition.bgColor}`}>
              <div className="text-sm text-gray-600">Condições para Trabalho</div>
              <div className={`text-lg font-semibold ${workCondition.color}`}>
                {workCondition.status}
              </div>
            </div>
          </div>

          {/* Detalhes Meteorológicos */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="flex items-center space-x-2">
              <Thermometer className="h-4 w-4 text-red-500" />
              <div>
                <div className="text-sm text-gray-600">Temperatura</div>
                <div className="font-semibold">{Math.round(weather.current.temperature)}°C</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Droplets className="h-4 w-4 text-blue-500" />
              <div>
                <div className="text-sm text-gray-600">Umidade</div>
                <div className="font-semibold">{weather.current.humidity}%</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Wind className="h-4 w-4 text-gray-500" />
              <div>
                <div className="text-sm text-gray-600">Vento</div>
                <div className="font-semibold">{Math.round(weather.current.windSpeed)} km/h</div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <CloudRain className="h-4 w-4 text-blue-600" />
              <div>
                <div className="text-sm text-gray-600">Precipitação</div>
                <div className="font-semibold">{weather.current.precipitation}%</div>
              </div>
            </div>
          </div>

          {/* Previsão 7 dias */}
          <div>
            <h4 className="font-semibold mb-3">Previsão 7 dias</h4>
            <div className="grid grid-cols-7 gap-2">
              {weather.forecast.map((day, index) => (
                <div key={index} className="text-center p-2 border rounded">
                  <div className="text-xs text-gray-600 mb-1">{day.day}</div>
                  <div className="flex justify-center mb-1">
                    {getWeatherIcon(day.icon, 20)}
                  </div>
                  <div className="text-sm font-semibold">{day.high}°</div>
                  <div className="text-xs text-gray-500">{day.low}°</div>
                  {day.precipitation > 0 && (
                    <div className="text-xs text-blue-600">{day.precipitation}%</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Alertas Climáticos */}
          {(weather.current.precipitation > 50 || weather.current.windSpeed > 40) && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <CloudRain className="h-5 w-5 text-red-600" />
                <div className="font-semibold text-red-800">Alerta Climático</div>
              </div>
              <div className="text-sm text-red-700 mt-1">
                {weather.current.precipitation > 50 && "Chuva forte prevista. "}
                {weather.current.windSpeed > 40 && "Ventos fortes. "}
                Considere adiar trabalhos externos.
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

