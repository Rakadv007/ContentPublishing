import ArticleCard from "./ArticleCard";

export default function MyArticles({
  articles,
  onEditArticle,
  onPublishArticle,
  onDeleteArticle,
}) {
  const allArticles = articles.length > 0 ? articles : [];

  return (
    <div className="section-view">
      <h1>My Articles</h1>
      {allArticles.length === 0 ? (
        <p style={{ fontSize: "18px", color: "#666", marginTop: "20px" }}>
          No articles yet. Create your first draft to get started!
        </p>
      ) : (
        <div style={{ marginTop: "20px" }}>
          {allArticles.map((article) => (
            <ArticleCard
              key={article.id}
              id={article.id}
              content={article.content}
              status={article.status}
              onEdit={() => {}}
              onSaveEdit={onEditArticle}
              onPublish={onPublishArticle}
              onDelete={onDeleteArticle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
