import { FormEvent, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { categories, PhotoCategory } from "../data/photos";
import { usePortfolio } from "../context/PortfolioContext";
import { PhotoCard } from "../components/Site";

export function GalleryPage() {
  const { photos, addPhoto, updatePhoto, deletePhoto } = usePortfolio();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [editing, setEditing] = useState<string | null>(null);
  const filtered = useMemo(() => photos.filter((photo) => (category === "All" || photo.category === category) && `${photo.title} ${photo.location} ${photo.description}`.toLowerCase().includes(query.toLowerCase())), [photos, category, query]);
  function submit(event: FormEvent<HTMLFormElement>, id?: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") || "").trim();
    const location = String(form.get("location") || "").trim();
    const description = String(form.get("description") || "").trim();
    const year = Number(form.get("year"));
    const kind = String(form.get("category")) as PhotoCategory;
    if (!title || title.length > 100 || !location || location.length > 100 || !description || description.length > 500 || !Number.isInteger(year) || year < 1900 || year > 2100 || !categories.includes(kind)) return;
    const photo = { title, location, year, category: kind, description };
    if (id) { updatePhoto(id, photo); setEditing(null); } else { addPhoto(photo); event.currentTarget.reset(); }
  }
  return <main className="page-width gallery-page"><div className="page-heading"><div><span className="eyebrow">THE COLLECTION</span><h1>Small moments,<br /><em>held in light.</em></h1></div><p>A living archive of coastlines, quiet rooms, and the way a place feels when you stay a little longer.</p></div>
    <details className="manage-panel"><summary>＋ Add a photograph</summary><PhotoForm onSubmit={(event) => submit(event)} submitText="Add to collection" /></details>
    <div className="gallery-tools"><label>Find a photograph<input aria-label="Search photographs" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search title, place, or story" /></label><label>Collection<select aria-label="Filter by collection" value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><span>{filtered.length} {filtered.length === 1 ? "photograph" : "photographs"}</span></div>
    {filtered.length ? <div className="photo-grid">{filtered.map((photo) => <div className="managed-photo" key={photo.id}><PhotoCard photo={photo} /><div className="photo-actions">{editing === photo.id ? <><PhotoForm photo={photo} onSubmit={(event) => submit(event, photo.id)} submitText="Save changes" /><button className="text-button" onClick={() => setEditing(null)}>Cancel</button></> : <><button className="text-button" onClick={() => setEditing(photo.id)}>Edit details</button><button className="text-button danger" onClick={() => deletePhoto(photo.id)} aria-label={`Delete ${photo.title}`}>Delete</button></>}</div></div>)}</div> : <div className="no-results"><h2>No photographs found</h2><p>Try a different search or category.</p><Link to="/gallery">Clear collection filter</Link></div>}
  </main>;
}

function PhotoForm({ photo, onSubmit, submitText }: { photo?: import("../data/photos").Photo; onSubmit: (event: FormEvent<HTMLFormElement>) => void; submitText: string }) {
  return <form className="photo-form" onSubmit={onSubmit}><label>Title<input name="title" defaultValue={photo?.title} required maxLength={100} /></label><label>Location<input name="location" defaultValue={photo?.location} required maxLength={100} /></label><label>Year<input name="year" type="number" defaultValue={photo?.year ?? new Date().getFullYear()} min="1900" max="2100" required /></label><label>Collection<select name="category" defaultValue={photo?.category ?? "Coast"}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label className="description-field">Description<input name="description" defaultValue={photo?.description} required maxLength={500} /></label><button>{submitText}</button></form>;
}
