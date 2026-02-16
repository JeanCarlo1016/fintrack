import "./NewsCard.css";

const NewsCard = ({ news }) => {
  return (
    <article className="news-card">
      <div className="news-image">
        <img src={news.thumb} alt={news.title} />
      </div>

      <div className="news-content">
        <h3>{news.title}</h3>
        <p>{news.description}</p>

        <a href={news.url} target="_blank" rel="noreferrer">
          Leer noticia →
        </a>
      </div>
    </article>
  );
};

export default NewsCard;
