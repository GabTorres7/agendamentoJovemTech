import "./SalaCard.css";

export function SalaCard({ sala, onAgendar }) {
  return (
    <div className="sala-card">
      <img src={sala.imagem} alt={sala.nome} />

      <div className="sala-info">
        <h3>{sala.nome}</h3>
        <p>{sala.descricao}</p>
        <button onClick={() => onAgendar(sala)}>
          Agendar
        </button>
      </div>
    </div>
  );
}