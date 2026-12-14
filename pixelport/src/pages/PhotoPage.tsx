import { Link, Navigate, useParams } from "react-router-dom";
import { usePortfolio } from "../context/PortfolioContext";

export function PhotoPage() {
  const { id } = useParams();
  const { photos } = usePortfolio();
  const photo = photos.find((item) => item.id === id);
  if (!photo) return <Navigate to="/gallery" replace />;
  return <main className="page-width detail-page"><Link className="back-link" to="/gallery">← Back to the collection</Link><div className="detail-image"><img src={photo.src} alt={photo.title} /></div><div className="detail-copy"><div><span className="eyebrow">{photo.category} · {photo.year}</span><h1>{photo.title}</h1><p className="detail-location">{photo.location}</p></div><p>{photo.description}</p></div></main>;
}
