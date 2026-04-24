function App() {
  const [donations, setDonations] = useState([]);
  const [filter, setFilter] = useState("");

  function addDonation(newDonation) {
    setDonations([...donations, newDonation]);
  }

  function toggleAtendido(id) {
    setDonations(
      donations.map((d) =>
        d.id === id ? { ...d, atendido: !d.atendido } : d
      )
    );
  }

  const filteredDonations = donations.filter((d) =>
    d.itens.join(" ").toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Rede de Doações</h1>

      <DonationForm addDonation={addDonation} />
      <Filter setFilter={setFilter} />

      {filteredDonations.map((donation) => (
        <DonationCard
          key={donation.id}
          donation={donation}
          toggleAtendido={toggleAtendido}
        />
      ))}
    </div>
  );
}

export default App;