import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sun, Cloud, Wind, Droplets, CloudRain } from "lucide-react";

export interface WeatherData {
  city: string;
  temperature: number;
  condition: string;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
}

interface WeatherCardProps {
  weatherData: WeatherData | null;
}

const WeatherIcon = ({ condition }: { condition: string }) => {
  switch (condition.toLowerCase()) {
    case "sunny":
      return <Sun className="w-16 h-16 text-yellow-500" />;
    case "clouds":
    case "cloudy":
      return <Cloud className="w-16 h-16 text-gray-500" />;
    case "rain":
      return <CloudRain className="w-16 h-16 text-blue-500" />;
    default:
      return <Sun className="w-16 h-16 text-yellow-500" />;
  }
};

export const WeatherCard = ({ weatherData }: WeatherCardProps) => {
  if (!weatherData) {
    return (
      <Card className="w-full max-w-md mx-auto shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Welcome!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-center text-muted-foreground">
            Enter a location to get the current weather.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl text-center">{weatherData.city}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center space-y-6">
        <div className="flex items-center space-x-4">
          <WeatherIcon condition={weatherData.condition} />
          <div>
            <p className="text-6xl font-bold">{weatherData.temperature}°F</p>
            <p className="text-lg text-muted-foreground">{weatherData.condition}</p>
          </div>
        </div>
        <div className="w-full grid grid-cols-3 gap-4 text-center pt-6 border-t">
          <div className="flex flex-col items-center gap-1">
            <ThermometerIcon className="w-5 h-5 text-muted-foreground" />
            <p className="font-semibold text-lg">{weatherData.feelsLike}°F</p>
            <p className="text-xs text-muted-foreground">Feels Like</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Droplets className="w-5 h-5 text-muted-foreground" />
            <p className="font-semibold text-lg">{weatherData.humidity}%</p>
            <p className="text-xs text-muted-foreground">Humidity</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Wind className="w-5 h-5 text-muted-foreground" />
            <p className="font-semibold text-lg">{weatherData.windSpeed} mph</p>
            <p className="text-xs text-muted-foreground">Wind</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

function ThermometerIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
    </svg>
  );
}