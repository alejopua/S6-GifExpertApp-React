import { GifList } from "./gifs/components/GifList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { mockGifs } from "./mock-data/gifs.mock";
import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchesBar } from "./shared/components/SearchesBar";

export const GifsApp = () => {
  return (
    <>
      {/* Header */}
      <CustomHeader
        title="Buscador de Gifs"
        description="Encuentra los mejores gifs aquí"
      />

      {/* search */}
      <SearchesBar placeholder="Buscar gifs" />

      {/* Busquedas previas */}
      <PreviousSearches searches={["Pacman", "Metroid", "Megaman", "Wicca"]} />

      {/* Gifs */}
      <GifList gifs={mockGifs} />
    </>
  );
};
