import { Link } from "react-router-dom";

export function AboutPage() {
  return <main className="page-width about-page"><span className="eyebrow">A NOTE FROM BEHIND THE CAMERA</span><h1>Attention is a<br /><em>kind of care.</em></h1><div className="about-copy"><p>PixelPort is a small, independent photography practice shaped by long walks, early light, and the details that ask for a second look.</p><p>The work lives between landscape and everyday life: a shoreline before the wind arrives, a window holding the afternoon, a field returning to itself.</p><p>Every frame begins with time. The camera is only how I bring a little of that time home.</p><Link className="button-link dark-button" to="/gallery">Spend time in the gallery <span>↗</span></Link></div><div className="about-signoff">MARA ELLIS <span>Photographer · Somewhere near the water</span></div></main>;
}
