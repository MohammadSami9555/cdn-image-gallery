"use client";
import { useState } from "react";

/* eslint-disable @next/next/no-img-element */

export default function Home() {
  const [category, setCategory] = useState("nature");
  const [preview, setPreview] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [loaded, setLoaded] = useState<string[]>([]); // ⏳ LOADED IMAGES

  type Item = { src: string; title: string };

  const images: Record<string, Item[]> = {
    nature: [
      { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470", title: "lake mountain" },
      { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee", title: "rock hill" },
      { src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e", title: "beach sea" },
      { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e", title: "forest trees" },
    ],
    city: [
      { src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b", title: "city street" },
      { src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b", title: "town houses" },
      { src: "https://images.unsplash.com/photo-1494526585095-c41746248156", title: "modern house" },
      { src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b", title: "old buildings" },
    ],
    people: [
      { src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d", title: "man face" },
      { src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e", title: "girl portrait" },
      { src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e", title: "boy smile" },
      { src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330", title: "woman red dress" },
    ],
    animals: [
      { src: "https://images.unsplash.com/photo-1517849845537-4d257902454a", title: "dog" },
      { src: "https://images.unsplash.com/photo-1508672019048-805c876b67e2", title: "cat" },
      { src: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0", title: "wolf mountain" },
      { src: "https://images.unsplash.com/photo-1507149833265-60c372daea22", title: "puppy cute" },
    ],
  };

  const toggleFavourite = (src: string) => {
    setFavourites((prev) =>
      prev.includes(src) ? prev.filter((x) => x !== src) : [...prev, src]
    );
  };

  return (
    <main
      className={`${dark ? "bg-gray-900 text-white" : "bg-white text-black"} min-h-screen p-6`}
    >
      {/* Top bar */}
      <div className="flex justify-between mb-4">
        <button
          onClick={() => setDark(!dark)}
          className="px-3 py-1 rounded-lg border"
        >
          {dark ? "Light Mode" : "Dark Mode"}
        </button>

        <h1 className="text-xl font-bold">CDN Image Gallery</h1>

        <div>❤️ {favourites.length}</div>
      </div>

      {/* Category Buttons */}
      {/* Category Buttons */}
<div className="flex gap-3 justify-center mb-4">
  {[
    { key: "nature", label: "Nature" },
    { key: "city", label: "City" },
    { key: "people", label: "People" },
    { key: "animals", label: "Animals" },
  ].map(btn => (
    <button
      key={btn.key}
      onClick={() => setCategory(btn.key)}
      className={`
        px-4 py-2 rounded-full border transition-all duration-200 font-medium

        ${category === btn.key
          ? "bg-blue-500 text-white shadow-lg scale-105"
          : "bg-gray-200 text-black hover:bg-gray-300"}
      `}
    >
      {btn.label}
    </button>
  ))}
</div>


      {/* Search */}
      <div className="flex justify-center mb-5">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search in this category…"
          className={`border px-4 py-2 rounded-xl w-72 ${
            dark ? "bg-gray-800 text-white" : ""
          }`}
        />
      </div>

      {/* Masonry Gallery */}
      <div className="columns-2 md:columns-4 gap-4">
        {images[category]
          .filter((item) =>
            item.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((item, index) => (
            <div key={index} className="relative mb-4">

              {/* BLUR LOADER WRAPPER */}
              <img
                src={`${item.src}?auto=format&w=800`}
                alt={item.title}
                loading="lazy"
                onLoad={() => setLoaded((prev) => [...prev, item.src])}
                className={`w-full rounded-xl cursor-pointer transition
                  ${
                    loaded.includes(item.src)
                      ? "blur-0"
                      : "blur-md grayscale"
                  }`}
                onClick={() => setPreview(item.src)}
              />

              {/* ❤️ Heart */}
              <button
                onClick={() => toggleFavourite(item.src)}
                className="absolute top-2 right-2 text-2xl"
              >
                {favourites.includes(item.src) ? "❤️" : "🤍"}
              </button>
            </div>
          ))}
      </div>

      {/* Lightbox */}
      {preview && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setPreview(null)}
        >
          <img
            src={preview}
            className="max-h-[90%] max-w-[90%] rounded-xl shadow-2xl"
            alt="preview"
          />
        </div>
      )}
    </main>
  );
}
