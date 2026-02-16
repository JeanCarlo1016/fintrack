import { useEffect, useState } from "react";
import { fetchCryptoNews } from "../../services/news-service";
import NewsCard from "./NewsCard";
import "./NewsList.css";

const NewsList = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const data = await fetchCryptoNews();
        setNews(data.slice(0, 6)); // solo 6 noticias
      } catch (err) {
        setError("No se pudieron cargar las noticias");
      } finally {
        setLoading(false);
      }
    };

    loadNews();
  }, []);

  if (loading) return <p>Cargando noticias...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section className="news-grid">
      {news.map((item) => (
        <NewsCard key={item.id} news={item} />
      ))}
    </section>
  );
};

export default NewsList;
