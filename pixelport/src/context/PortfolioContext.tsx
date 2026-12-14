import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { initialPhotos, Photo } from "../data/photos";

type NewPhoto = Pick<Photo, "title" | "location" | "year" | "category" | "description">;
type Portfolio = { photos: Photo[]; addPhoto: (photo: NewPhoto) => void; updatePhoto: (id: string, photo: NewPhoto) => void; deletePhoto: (id: string) => void };
const PortfolioContext = createContext<Portfolio | null>(null);
const storageKey = "pixelport.photos.v1";

export function PortfolioProvider({ children }: PropsWithChildren) {
  const [photos, setPhotos] = useState(initialPhotos);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every((photo) => photo && typeof photo.id === "string" && typeof photo.title === "string")) setPhotos(parsed as Photo[]);
      }
    } catch {
      localStorage.removeItem(storageKey);
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(storageKey, JSON.stringify(photos));
  }, [photos, ready]);
  const value: Portfolio = {
    photos,
    addPhoto: (photo) => setPhotos((items) => [{ ...photo, id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`, src: "/photos/flowers.svg" }, ...items]),
    updatePhoto: (id, photo) => setPhotos((items) => items.map((item) => item.id === id ? { ...item, ...photo } : item)),
    deletePhoto: (id) => setPhotos((items) => items.filter((item) => item.id !== id))
  };
  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const value = useContext(PortfolioContext);
  if (!value) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return value;
}
