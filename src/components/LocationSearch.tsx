import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import { useState } from "react";

interface LocationSearchProps {
  onSearch: (location: string) => void;
}

export const LocationSearch = ({ onSearch }: LocationSearchProps) => {
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    if (location.trim()) {
      onSearch(location.trim());
    }
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="flex w-full max-w-md items-center space-x-2 mx-auto mb-8">
      <Input
        type="text"
        placeholder="Enter a city name"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        onKeyPress={handleKeyPress}
        className="flex-grow"
      />
      <Button type="submit" onClick={handleSearch}>
        <Search className="h-4 w-4 mr-2" />
        Search
      </Button>
    </div>
  );
};