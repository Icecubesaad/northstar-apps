export type PhotoCategory = "Coast" | "Highlands" | "Botanical" | "Architecture" | "Night";
export type Photo = { id: string; title: string; location: string; year: number; category: PhotoCategory; description: string; src: string; featured?: boolean };

export const initialPhotos: Photo[] = [
  { id: "salt-air", title: "Salt air, slow morning", location: "North Shore", year: 2025, category: "Coast", description: "A pale horizon settles over the water before the village wakes.", src: "/photos/coast.svg", featured: true },
  { id: "quiet-ridge", title: "The quiet ridge", location: "Blue Mountain Pass", year: 2024, category: "Highlands", description: "Layered ridgelines hold the last blue light of the day.", src: "/photos/mist.svg", featured: true },
  { id: "glass-house", title: "A house made of light", location: "Cedar Quarter", year: 2025, category: "Architecture", description: "Warm rooms and cool glass meet at the edge of the garden.", src: "/photos/glass.svg" },
  { id: "wild-quiet", title: "Wild, then quiet", location: "Meadow Road", year: 2024, category: "Botanical", description: "A small field of flowers softens the end of summer.", src: "/photos/flowers.svg" },
  { id: "afterglow", title: "Afterglow, 8:14 PM", location: "West Pier", year: 2025, category: "Night", description: "One last ribbon of light crosses the harbor at dusk.", src: "/photos/night.svg" },
  { id: "long-way-home", title: "The long way home", location: "Highland Road", year: 2023, category: "Highlands", description: "A winding road draws a line through the late-season hills.", src: "/photos/road.svg" }
];
export const categories: PhotoCategory[] = ["Coast", "Highlands", "Botanical", "Architecture", "Night"];
