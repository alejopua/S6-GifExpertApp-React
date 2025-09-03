import { useState } from "react";

import { GifList } from "./gifs/components/GifList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";

import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchesBar } from "./shared/components/SearchesBar";

import { getGifsByQuery } from "./gifs/actions/get-gifs-by-query.action";
import type { Gif } from "./gifs/interfaces/gif.interface";

export const GifsApp = () => {
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);

  const handleTermClicked = (term: string) => {
    console.log({ term });
  };

  const handleSearch = async (query: string) => {
    const formatQuery = query?.trim().toLowerCase();
    if (formatQuery && !previousTerms.includes(formatQuery)) {
      setPreviousTerms((prevTerms) => [formatQuery, ...prevTerms].slice(0, 8));

      const gifs = await getGifsByQuery(formatQuery);
      setGifs(gifs);
    }
  };

  return (
    <>
      {/* Header */}
      <CustomHeader
        title="Buscador de Gifs"
        description="Encuentra los mejores gifs aquí"
      />

      {/* search */}
      <SearchesBar placeholder="Buscar gifs" onQuery={handleSearch} />

      {/* Busquedas previas */}
      <PreviousSearches
        searches={previousTerms}
        onLabelClicked={handleTermClicked}
      />

      {/* Gifs */}
      <GifList gifs={gifs} />
    </>
  );
};
