import { useState } from "react";
import { WeatherCard, WeatherData } from "@/components/WeatherCard";
import { LocationSearch } from "@/components/LocationSearch";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { showError } from "@/utils/toast";
import { ThemeToggle } from "@/components/ThemeToggle"; // Import ThemeToggle

const Index = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  const handleSearch = (location: string) => {
    // In a real app, you would fetch data from a weather API.
    // For now, we'll show a message and use mock data.
    showError("This is a demo. Real API calls are not implemented.");
    
    const mockWeatherData: WeatherData = {
        city: location.charAt(0).toUpperCase() + location.slice(1),
        temperature: Math.floor(Math.random() * 50) + 50, // Random temp between 50-100
        condition: ["Sunny", "Cloudy", "Rain"][Math.floor(Math.random() * 3)],
        feelsLike: Math.floor(Math.random() * 50) + 50,
        humidity: Math.floor(Math.random() * 50) + 50,
        windSpeed: Math.floor(Math.random() * 15) + 5,
    };

    setWeatherData(mockWeatherData);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4 flickering-background">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">
          Weather App
        </h1>
        <LocationSearch onSearch={handleSearch} />
        <WeatherCard weatherData={weatherData} />
      </div>
      <div className="absolute bottom-0 right-0 p-4">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;