interface Props {
  searches: string[];
}

export const PreviousSearches = ({ searches }: Props) => {
  return (
    //Busquedas previas
    <div className="previous-searches">
      <h2>Búsquedas previas</h2>
      <ul className="previous-searches-list">
        {searches.map((searched) => (
          <li key={searched}>{searched}</li>
        ))}
      </ul>
    </div>
  );
};
