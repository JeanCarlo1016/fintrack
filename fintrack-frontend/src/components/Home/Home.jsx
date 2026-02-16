import NewsList from "../../components/News/NewsList";
import "./Home.css";

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <h1>Trackea el mercado cripto en tiempo real</h1>
        <p>
          Noticias, precios y control de tu portafolio en una sola plataforma.
        </p>
      </section>

      <section className="news-section">
        <h2>📰 Últimas noticias</h2>
        <NewsList />
      </section>
    </div>
  );
};

export default Home;
