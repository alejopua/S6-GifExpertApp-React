import { useEffect, useState, type KeyboardEvent } from "react";

interface Props {
  placeholder?: string;

  onQuery: (query: string) => void;
}

export const SearchesBar = ({ placeholder = "Buscar", onQuery }: Props) => {
  const [query, setQuery] = useState("");

  // debounce: Técnica de optimización que consiste en retrasar la ejecución de una función hasta que pase cierto tiempo sin que se vuelva a invocar. Es especialmente útil para:
  // 1. Limitar llamadas a funciones costosas - Como peticiones a APIs o cálculos complejos
  // 2. Mejorar la experiencia de usuario - Por ejemplo, en búsquedas en tiempo real
  useEffect(() => {
    const timeOutId = setTimeout(() => {
      onQuery(query);
    }, 1500);

    return () => {
      clearTimeout(timeOutId);
    };
  }, [query, onQuery]);

  const handleSearch = () => {
    onQuery(query);
    setQuery("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    // search
    <div className="search-container">
      <input
        type="text"
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={handleSearch}>Buscar</button>
    </div>
  );
};
