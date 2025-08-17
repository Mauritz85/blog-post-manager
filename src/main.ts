import "./style.css";
import { v4 as generateId } from "uuid";
import { sortPosts } from "./helpers";
import { fetchFromLS, savePostsToLs } from "./storage";
import { renderPosts, createPostElement, handleOnClick } from "./blog";
import type { IBlogPost } from "./types";

const formEl = document.querySelector<HTMLFormElement>("#form")!;
const blogSection = document.querySelector<HTMLElement>("#blog-section")!;
const nameInput = document.querySelector<HTMLInputElement>("#name-input")!;
const subjectInput =
  document.querySelector<HTMLInputElement>("#subject-input")!;
const commentInput =
  document.querySelector<HTMLInputElement>("#comment-input")!;
const sortSelect = document.querySelector<HTMLSelectElement>("#sort-select")!;

let posts: IBlogPost[] = fetchFromLS();

renderPosts(sortPosts(posts, "date"));

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const newPost: IBlogPost = {
    id: generateId(),
    author: nameInput.value,
    subject: subjectInput.value,
    comment: commentInput.value,
    date: new Date().toISOString(),
  };

  posts.unshift(newPost);
  savePostsToLs(posts);

  formEl
    .querySelectorAll<HTMLInputElement>(".input")
    .forEach((i) => (i.value = ""));
  blogSection.insertAdjacentElement("afterbegin", createPostElement(newPost));
});

sortSelect.addEventListener("change", () => {
  const selected = sortSelect.value as "date" | "author";
  renderPosts(sortPosts(posts, selected));
});

blogSection.addEventListener("click", (e) =>
  handleOnClick(e, posts, (newPosts) => {
    posts = newPosts;
    savePostsToLs(posts); 
  })
);
