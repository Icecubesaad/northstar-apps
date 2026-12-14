import { Route, Routes } from "react-router-dom";
import { SiteFooter, SiteHeader } from "./components/Site";
import { PortfolioProvider } from "./context/PortfolioContext";
import { AboutPage } from "./pages/AboutPage";
import { GalleryPage } from "./pages/GalleryPage";
import { HomePage } from "./pages/HomePage";
import { PhotoPage } from "./pages/PhotoPage";

export function AppRoutes() {
  return <PortfolioProvider><SiteHeader /><Routes><Route path="/" element={<HomePage />} /><Route path="/gallery" element={<GalleryPage />} /><Route path="/photo/:id" element={<PhotoPage />} /><Route path="/about" element={<AboutPage />} /><Route path="*" element={<main className="page-width not-found"><h1>That frame is out of view.</h1><a href="/gallery">Return to the gallery</a></main>} /></Routes><SiteFooter /></PortfolioProvider>;
}
