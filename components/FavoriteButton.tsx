"use client";

import { useEffect, useState } from "react";

interface Props {
  productId: number;
}

function getFavorites(): number[] {
  try {
    const stored = localStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export default function FavoriteButton({ productId }: Props) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = getFavorites();
    setIsFavorite(favorites.includes(productId));
  }, [productId]);

  const toggleFavorite = () => {
    const favorites = getFavorites();

    const updatedFavorites = favorites.includes(productId)
      ? favorites.filter((id) => id !== productId)
      : [...favorites, productId];

    localStorage.setItem("favorites", JSON.stringify(updatedFavorites));
    setIsFavorite(updatedFavorites.includes(productId));
  };

  return (
    <button onClick={toggleFavorite}>
      {isFavorite ? "❤️" : "🤍"}
    </button>
  );
}
