import { useEffect, useState } from "react";
import { api } from "../services/api";
import { SalaCard } from "../components/SalaCard/SalaCard";
import { Modal } from "../components/Modal/Modal";
import { Button } from "../components/Button/Button";

export function Reservas() {
  const [salas, setSalas] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [salaSelecionada, setSalaSelecionada] = useState(null);

  async function carregarDados() {
    setSalas((await api.get("/salas")).data);
    setReservas((await api.get("/reservas")).data);
  }

  function horarioOcupado(data, hora, sala) {
    return reservas.some(
      r => r.sala === sala && r.data === data && r.hora === hora
    );
  }

  async function criarReserva(e) {
  e.preventDefault();

  const data = e.target.data.value;
  const hora = e.target.hora.value;

  if (!data || !hora) {
    alert("Preencha todos os campos");
    return;
  }

  if (horarioOcupado(data, hora, salaSelecionada.nome)) {
    alert("❌ Esse horário já está reservado para essa sala.");
    return;
  }

  await api.post("/reservas", {
    sala: salaSelecionada.nome,
    data,
    hora,
    status: "Reservada"
  });

  alert("✅ Reserva realizada com sucesso!");

  setSalaSelecionada(null);
  carregarDados();
}

  async function cancelar(id) {
    await api.delete(`/reservas/${id}`);
    carregarDados();
  }

  useEffect(() => {
    carregarDados();
  }, []);

  return (
    <main style={{ padding: "40px" }}>
      <h2>Salas disponíveis</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {salas.map(sala => (
          <SalaCard key={sala.id} sala={sala} onAgendar={setSalaSelecionada} />
        ))}
      </div>

      {salaSelecionada && (
        <Modal onClose={() => setSalaSelecionada(null)}>
          <h3>{salaSelecionada.nome}</h3>
          <form onSubmit={criarReserva}>
            <input type="date" name="data" required />
            <input type="time" name="hora" required />
            <Button text="Confirmar reserva" type="submit" />
          </form>
        </Modal>
      )}

      <h2 style={{ marginTop: "40px" }}>Reservas</h2>

      {reservas.map(r => (
        <div key={r.id}>
          {r.sala} — {r.data} às {r.hora}
          <button onClick={() => cancelar(r.id)}>❌</button>
        </div>
      ))}
    </main>
  );
}