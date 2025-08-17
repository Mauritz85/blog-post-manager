import type { IBlogPost } from "./types";

export function formatDate(dateISO: string): string {
  const date = new Date(dateISO);
  return new Intl.DateTimeFormat("sv-SE", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function sortPosts(posts: IBlogPost[], sortBy: "date" | "author"): IBlogPost[] {
  return [...posts].sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.date).getTime() - new Date(a.date).getTime(); // nyaste först
    }
    if (sortBy === "author") {
      return a.author.localeCompare(b.author, "sv");
    }
    return 0;
  });
}
