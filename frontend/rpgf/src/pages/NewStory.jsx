import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/NewStory.css";

function NewStory() {
  const navigate = useNavigate();

  const [campaignTitle, setCampaignTitle] = useState("");
  const [sessionNumber, setSessionNumber] = useState("");
  const [gameDate, setGameDate] = useState("");
  const [summary, setSummary] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/v1/story", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          campaignTitle,
          sessionNumber,
          gameDate,
          summary,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("Status:", response.status);
        console.error("Erro da API:", errorText);
        throw new Error("Erro ao cadastrar história");
      }

      navigate("/home");
    } catch (error) {
      console.error(error);
      alert("Erro ao cadastrar história");
    }
  }

  return (
    <main className="new-story-page">
      <section className="new-story-card">
        <button className="back-button" onClick={() => navigate("/home")}>
          ← Voltar
        </button>

        <h1>Nova história</h1>

        <p className="new-story-description">
          Cadastre uma nova campanha ou sessão para manter seu RPG organizado.
        </p>

        <form className="new-story-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Título da campanha</label>
            <input
              type="text"
              placeholder="Ex: Ordem Paranormal"
              value={campaignTitle}
              onChange={(event) => setCampaignTitle(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Número da sessão</label>
            <input
              type="number"
              placeholder="Ex: 1"
              value={sessionNumber}
              onChange={(event) => setSessionNumber(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Data do jogo</label>
            <input
              type="date"
              value={gameDate}
              onChange={(event) => setGameDate(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Resumo da história</label>
            <textarea
              placeholder="Escreva um resumo do que aconteceu na sessão..."
              value={summary}
              onChange={(event) => setSummary(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="submit-story-button">
            Cadastrar história
          </button>
        </form>
      </section>
    </main>
  );
}

export default NewStory;
