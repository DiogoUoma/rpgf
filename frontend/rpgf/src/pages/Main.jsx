import { useNavigate } from "react-router-dom";
import "../styles/MainPage.css";

function Main() {
  const navigate = useNavigate();

  return (
    <main className="main-page">
      <header className="main-header">
        <h1 className="logo">RPGF</h1>
        <button className="login-button" onClick={() => navigate("/login")}>
          Login
        </button>
      </header>

      <section className="hero">
        <div className="hero-content">
          <span className="tag">Organizador de Campanhas de RPG</span>
          <h2>Guarde suas hístorias em um unico lugar.</h2>
          <p>
            O RPGF ajuda você a registrar sessões, acompanhar campanhas,
            organizar datas e manter o histórico das aventuras do seu grupo.
          </p>

          <div className="hero-buttons">
            <button
              onClick={() => navigate("/login")}
              className="primary-button"
            >
              Começar agora
            </button>
            <button className="secondary-button">Ver Funcionalidades</button>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <h3>Campanhas</h3>
          <p>Cadastre suas campanhas e mantenha tudo organizado.</p>
        </div>

        <div className="feature-card">
          <h3>Sessões</h3>
          <p>Registre número da sessão, data e resumo da aventura.</p>
        </div>

        <div className="feature-card">
          <h3>Histórico</h3>
          <p>Consulte facilmente tudo que já aconteceu na mesa.</p>
        </div>
      </section>
    </main>
  );
}

export default Main;
