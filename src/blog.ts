import { formatDate } from "./helpers";
import type { IBlogPost } from "./types";

const blogSection = document.querySelector<HTMLElement>("#blog-section")!;

export function renderPosts(posts: IBlogPost[]): void {
  blogSection.innerHTML = "";
  posts.forEach((p) => blogSection.insertAdjacentElement("beforeend", createPostElement(p)));
}

export function createPostElement(blogPost: IBlogPost): HTMLElement {
  const { id, author, subject, comment, date } = blogPost;
  const container = document.createElement("article");
  container.id = id;
  container.classList.add("post-container");

  container.innerHTML = /* HTML */`
    <div class="subject-button-container">
      <h4 class="post-subject">${subject}</h4>
      <span class="button-container">
        <button class="edit-btn">
          <span class="material-symbols-outlined edit-icon">edit</span>
        </button>
        <button class="delete-btn">
          <span class="material-symbols-outlined button-icon">delete</span>
        </button>
      </span>
    </div>
    <p class="post-comment">${comment}</p>
    <div class="author-date-container">
      <h4 class="post-author">${author}</h4>
      <p class="post-date">${formatDate(date)}</p>
    </div>
  `;

  return container;
}

export function handleOnClick(
  event: MouseEvent,
  posts: IBlogPost[],
  updatePosts: (newPosts: IBlogPost[]) => void
): void {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;

  const postContainer = target.closest<HTMLElement>(".post-container");
  if (!postContainer) return;

  if (target.closest(".delete-btn")) {
    const updated = posts.filter((p) => p.id !== postContainer.id);
    updatePosts(updated);
    postContainer.remove();
  }

  if (target.closest(".edit-btn")) {
    const commentEl = postContainer.querySelector(".post-comment");
    if (!commentEl) return;
    const currentValue = commentEl.textContent || "";
    commentEl.outerHTML = `<textarea class="edit-input">${currentValue}</textarea>`;
    const editBtn = postContainer.querySelector(".edit-btn");
    editBtn?.classList.replace("edit-btn", "check-btn");
    editBtn!.innerHTML = `<span class="material-symbols-outlined edit-icon">check</span>`;
  }

  if (target.closest(".check-btn")) {
    const textarea = postContainer.querySelector<HTMLTextAreaElement>(".edit-input");
    if (!textarea) return;
    const newValue = textarea.value;
    textarea.outerHTML = `<p class="post-comment">${newValue}</p>`;
    const checkBtn = postContainer.querySelector(".check-btn");
    checkBtn?.classList.replace("check-btn", "edit-btn");
    checkBtn!.innerHTML = `<span class="material-symbols-outlined edit-icon">edit</span>`;

    const index = posts.findIndex((p) => p.id === postContainer.id);
    posts[index].comment = newValue;
    updatePosts(posts);
  }
}
