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

// 1. Cuál es el patrón de diseño principal para que un componente hijo pueda comunicar información o eventos a su componente padre (por ejemplo, notificar que se hizo clic en un término de búsqueda)?
// El componente padre pasa una función (callback) al hijo a través de las props. El hijo ejecuta esa función cuando ocurre un evento, pasándole los datos necesarios como argumentos.
// Este es el patrón canónico en React, a menudo llamado "levantar el estado" (lifting state up). El padre mantiene el control de la lógica y le da al hijo la "capacidad" de activarla a través de la función pasada por props.

// 2. ¿Cuál es el objetivo principal de implementar un patrón "debounce" en una funcionalidad de búsqueda que se activa mientras el usuario escribe?
// Optimizar el rendimiento y evitar un número excesivo de peticiones a la API, ejecutando la búsqueda solo después de que el usuario ha dejado de escribir por un instante.
// El debounce es una técnica de optimización que agrupa múltiples llamadas a una función en un corto período de tiempo en una sola, mejorando significativamente el rendimiento y la experiencia del usuario.

// 3. ¿Por qué es una buena práctica "mapear" o transformar la data que viene de una API externa (como Giphy) a una interfaz propia (interface Gif) en lugar de usar la respuesta cruda directamente en la aplicación?
// respuesta: Desacopla la aplicación de la estructura de la API. Si la API cambia su formato de respuesta en el futuro, solo se necesita actualizar el "mapeo" en un lugar, en lugar de modificar todos los componentes que la consumen.
// Correcto. Este patrón, a veces llamado "Adaptador", hace que la aplicación sea más robusta y fácil de mantener. El resto de la aplicación trabaja con un modelo de datos consistente y propio, aislado de los cambios de fuentes externas.

// 4. Al utilizar una librería como Axios, ¿qué ventaja clave ofrece la creación de una instancia preconfigurada (axios.create) para una API específica?
// Respuesta: Permite centralizar la configuración base (como la baseURL y parámetros comunes como la api_key), evitando la repetición de código y facilitando el mantenimiento.
// Correcto. Este enfoque sigue el principio DRY (Don't Repeat Yourself - No te repitas). Si la URL base o un parámetro común como la clave de API necesitan cambiar, solo se modifica en un lugar.

// 5. Verdadero o Falso: El hook useEffect se ejecuta únicamente cuando el componente se monta por primera vez en la pantalla.
// respuesta: Falso. useEffect se ejecuta después del primer renderizado y, adicionalmente, cada vez que una de las variables incluidas en su arreglo de dependencias cambia de valor entre renderizados. Si el arreglo de dependencias está vacío ([]), entonces sí se ejecuta solo una vez.
