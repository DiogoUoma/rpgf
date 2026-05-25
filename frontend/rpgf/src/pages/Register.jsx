import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "../styles/RegisterPage.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  async function handleRegister(e) {
    e.preventDefault();

    try {
      await api.post("/v1/auth/register", {
        name,
        email,
        password,
      });

      alert("Usuário cadastrado com sucesso");
      navigate("/");
    } catch (error) {
      alert("Erro ao cadastrar usuário");
      console.log(error);
    }
  }

  return (
    <main className="register-page">
      <section className="register-card">
        <button className="back-button" onClick={() => navigate("/")}>
          ← Voltar
        </button>

        <h1>Criar conta</h1>

        <p className="register-description">
          Cadastre-se para começar a organizar suas campanhas e sessões de RPG.
        </p>

        <form onSubmit={handleRegister} className="register-form">
          <div className="form-group">
            <label>Nome</label>
            <input
              type="text"
              placeholder="Digite seu nome"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Digite seu email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Senha</label>
            <input
              type="password"
              placeholder="Mínimo de 8 caracteres"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              required
            />
          </div>

          <button type="submit" className="register-submit">
            Criar conta
          </button>
        </form>

        <p className="login-text">
          Já tem uma conta?{" "}
          <span onClick={() => navigate("/login")}>Entrar</span>
        </p>
      </section>
    </main>
  );
}

export default Register;
