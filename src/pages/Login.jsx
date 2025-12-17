import { Card } from "../components/Card/Card";
import { Button } from "../components/Button/Button";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { api } from "../services/api";

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const response = await api.get(
      `/users?email=${email}&password=${password}`
    );

    if (response.data.length > 0) {
      login(email);
      navigate("/reservas");
    } else {
      alert("Usuário ou senha inválidos");
    }
  }

  return (
    <main style={{ padding: "40px", maxWidth: "400px", margin: "0 auto" }}>
    <Card title="Acesso ao Sistema">
        <p style={{ marginBottom: "20px", fontSize: "16px" }}>
        Entre com suas credenciais para acessar o sistema
        de agendamento de salas da Jovem Tech.
        </p>

    <form onSubmit={handleSubmit}>
        <input name="email" type="email" placeholder="Digite seu email institucional" required />
        <input name="password" type="password" placeholder="Digite sua senha" required />
        <Button text="Entrar no sistema" type="submit" />
    </form>
    </Card>
    </main>
  );
}