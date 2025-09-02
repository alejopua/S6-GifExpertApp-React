import { mockGifs } from "./mock-data/gifs.mock";
export const GifsApp = () => {
  return (
    <>
      {/* Header?\ */}
      <div className="content-center">
        <h1>Buscador de Gifs</h1>
        <p>Encuentra los mejores gifs aquí</p>
      </div>

      {/* search */}
      <div className="search-container">
        <input type="text" placeholder="Buscar gifs" />
        <button>Buscar</button>
      </div>

      {/* Busquedas previas */}
      <div className="previous-searches">
        <h2>Búsquedas previas</h2>
        <ul className="previous-searches-list">
          <li>Pacman</li>
          <li>Metroid</li>
          <li>Megaman</li>
          <li>Wicca</li>
        </ul>
      </div>

      {/* Gifs */}
      <div className="gifs-container">
        {mockGifs.map((gif) => (
          <div key={gif.id} className="gif-card">
            <img src={gif.url} alt={gif.title} />
            <h3>{gif.title}</h3>
            <p>
              {gif.width}x{gif.height} (1.5mb)
            </p>
          </div>
        ))}
      </div>
    </>
  );
};
