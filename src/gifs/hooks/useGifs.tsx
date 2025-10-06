import { useRef, useState } from "react";
import { getGifsByQuery } from "../actions/get-gifs-by-query.action";
import type { Gif } from "../interfaces/gif.interface";

// const gifsCache: Record<string, Gif[]> = {};

export const useGifs = () => {
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
  const [gifs, setGifs] = useState<Gif[]>([]);
  const gifsCache = useRef<Record<string, Gif[]>>({});

  const handleTermClicked = async (term: string) => {
    if (gifsCache.current[term]) {
      setGifs(gifsCache.current[term]);
      return;
    }

    const gifs = await getGifsByQuery(term);
    setGifs(gifs);
  };

  const handleSearch = async (query: string) => {
    const formatQuery = query?.trim().toLowerCase();
    if (formatQuery && !previousTerms.includes(formatQuery)) {
      setPreviousTerms((prevTerms) => [formatQuery, ...prevTerms].slice(0, 8));

      const gifs = await getGifsByQuery(formatQuery);
      setGifs(gifs);

      gifsCache.current[formatQuery] = gifs;
    }
  };

  return {
    //Values
    gifs,
    previousTerms,

    //Methods
    handleTermClicked,
    handleSearch,
  };
};
