function Filter({ setFilter }) {
  return (
    <div>
      <h2>Filtrar por item</h2>

      <input
        placeholder="Ex: alimento, roupa..."
        onChange={(e) => setFilter(e.target.value)}
      />
    </div>
  );
}

export default Filter;