import type { IBlogPost } from "./types";

const LOCAL_KEY = "localPosts";

export function fetchFromLS(): IBlogPost[] {
  const data = localStorage.getItem(LOCAL_KEY);
  return data ? JSON.parse(data) : [];
}

export function savePostsToLs(posts: IBlogPost[]): void {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(posts));
}
