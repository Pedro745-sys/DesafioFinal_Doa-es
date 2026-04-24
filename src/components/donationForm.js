import { useState } from "react";

function donationForm({ addDonation }) {
  const [nome, setNome] = useState("");
  const [cidade, setCidade] = useState("");
  const [itens, setItens] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const novaDoacao = {
      id: Date.now(),
      nome,
      cidade,
      itens: itens.split(","),
      atendido: false,
    };

    addDonation(novaDoacao);

    setNome("");
    setCidade("");
    setItens("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Criar Pedido</h2>

      <input
        placeholder="Nome do abrigo"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        required
      />

      <input
        placeholder="Cidade"
        value={cidade}
        onChange={(e) => setCidade(e.target.value)}
        required
      />

      <input
        placeholder="Itens (separados por vírgula)"
        value={itens}
        onChange={(e) => setItens(e.target.value)}
        required
      />

      <button type="submit">Adicionar</button>
    </form>
  );
}

export default donationForm;