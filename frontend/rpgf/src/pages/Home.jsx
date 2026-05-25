import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/HomePage.css";

function Home() {
  const navigate = useNavigate();

  const [stories, setStories] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchStories();
  }, []);

  async function fetchStories() {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8080/v1/story", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Erro ao buscar histórias");
      }

      const data = await response.json();

      setStories(data);
    } catch (error) {
      console.error(error);
    }
  }

  const filteredStories = stories.filter((story) =>
    story.campaingTitle.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main className="home-page">
      <header className="home-header">
        <h1>RPGF</h1>

        <button
          className="logout-button"
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/");
          }}
        >
          Sair
        </button>
      </header>

      <section className="home-content">
        <div className="home-title-area">
          <div>
            <h2>Minhas histórias</h2>
            <p>Organize suas campanhas, sessões e aventuras.</p>
          </div>

          <button
            className="add-story-button"
            onClick={() => navigate("/stories/new")}
          >
            + Nova história
          </button>
        </div>

        <input
          className="search-bar"
          type="text"
          placeholder="Buscar história..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <section className="stories-list">
          {filteredStories.map((story) => (
            <article className="story-card" key={story.id}>
              <div className="story-card-header">
                <h3>{story.campaingTitle}</h3>

                <span>Sessão #{story.sessionNumber}</span>
              </div>

              <p className="story-date">
                {new Date(story.gameDate).toLocaleDateString("pt-BR")}
              </p>

              <p className="story-summary">{story.summary}</p>

              <div className="story-actions">
                <button>Ver detalhes</button>
                <button>Editar</button>
                <button className="delete-button">Excluir</button>
              </div>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}

export default Home;
