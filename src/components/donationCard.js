function donationCard({ donation, toggleAtendido }) {
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{donation.nome}</h3>
      <p><strong>Cidade:</strong> {donation.cidade}</p>
      <p><strong>Itens:</strong> {donation.itens.join(", ")}</p>

      <p>
        Status: {donation.atendido ? "Atendido ✅" : "Pendente ⏳"}
      </p>

      <button onClick={() => toggleAtendido(donation.id)}>
        Marcar como {donation.atendido ? "Pendente" : "Atendido"}
      </button>
    </div>
  );
}

export default donationCard;