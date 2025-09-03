interface Props {
  placeholder?: string;
}

export const SearchesBar = ({ placeholder = "Buscar" }: Props) => {
  return (
    // search
    <div className="search-container">
      <input type="text" placeholder={placeholder} />
      <button>Buscar</button>
    </div>
  );
};
