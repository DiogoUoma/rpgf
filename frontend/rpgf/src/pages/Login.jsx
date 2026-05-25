import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";
import "../styles/LoginPage.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const response = await api.post("/v1/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      navigate("/home");
    } catch (error) {
      alert("Email ou senha inválidos");
      console.log(error);
    }
  }
  return (
    <main className="login-page">
      <section className="login-card">
        <button className="back-button" onClick={() => navigate("/")}>
          ← Voltar
        </button>

        <h1>Entrar no RPGF</h1>

        <p className="login-description">
          Acesse sua conta para continuar organizando suas campanhas.
        </p>

        <form onSubmit={handleLogin} className="login-form">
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
              placeholder="Digite sua senha"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-submit">
            Entrar
          </button>
        </form>

        <p className="register-text">
          Ainda não tem conta?{" "}
          <span onClick={() => navigate("/register")}>Criar conta</span>
        </p>
      </section>
    </main>
  );
}

export default Login;
