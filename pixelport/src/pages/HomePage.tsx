import { Link } from "react-router-dom";
import { usePortfolio } from "../context/PortfolioContext";
import { PhotoCard } from "../components/Site";

export function HomePage() {
  const { photos } = usePortfolio();
  const featured = photos.find((photo) => photo.featured) ?? photos[0];
  return <main><section className="home-hero"><div className="home-hero-inner"><span className="eyebrow">A PHOTOGRAPHIC JOURNAL</span><h1>Light has a way<br />of <em>staying.</em></h1><p>Photographs from the edges of the day, made slowly and kept close.</p><Link className="button-link" to="/gallery">Explore the collection <span>↗</span></Link><div className="hero-index">01 <i /> 06 <span>FIELD NOTES · 2025</span></div></div><div className="home-hero-image"><img src={featured?.src ?? "/photos/coast.svg"} alt={featured?.title ?? "Quiet landscape"} /><span>01 / NORTH SHORE</span></div></section><section className="home-collection page-width"><div className="section-heading"><div><span className="eyebrow">RECENT FRAMES</span><h2>Places to return to</h2></div><Link to="/gallery">View all photographs ↗</Link></div><div className="photo-grid">{photos.slice(0, 3).map((photo) => <PhotoCard key={photo.id} photo={photo} />)}</div></section></main>;
}
