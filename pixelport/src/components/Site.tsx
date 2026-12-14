import { Link, NavLink } from "react-router-dom";

export function SiteHeader() {
  return <header className="site-header"><Link to="/" className="wordmark"><span className="mark">P</span> pixelport</Link><nav aria-label="Main navigation"><NavLink to="/gallery">Gallery</NavLink><NavLink to="/about">About</NavLink></nav><span className="availability"><i /> AVAILABLE FOR SELECT PROJECTS</span></header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><span>PIXELPORT STUDIO · 2025</span><span>Light, place, and the spaces between.</span></footer>;
}

export function PhotoCard({ photo }: { photo: import("../data/photos").Photo }) {
  return <article className="photo-card"><Link className="photo-link" to={`/photo/${photo.id}`}><img src={photo.src} alt={photo.title} /><div className="photo-card-copy"><span>{photo.location} · {photo.year}</span><h3>{photo.title}</h3></div></Link></article>;
}
