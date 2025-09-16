import { WeatherCard } from "@/components/WeatherCard";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">
          Weather App
        </h1>
        <WeatherCard />
      </div>
      <div className="absolute bottom-0 right-0 p-4">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;