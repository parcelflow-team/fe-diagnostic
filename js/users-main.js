import { getUsers, getUserPosts, getUserTodos } from "./api.js";
import { renderStatus, renderUser, renderPost, renderTodos } from "./render.js";

const searchInput = document.getElementById("search-input");
const usersStatus = document.getElementById("users-status");
const usersList = document.getElementById("users-list");
const detailsStatus = document.getElementById("details-status");
const postsList = document.getElementById("posts-list");
const todosList = document.getElementById("todos-list");

let allUsers = [];

async function init() {
  renderStatus(usersStatus, "Loading users...");
  try {
    allUsers = await getUsers();
    if (allUsers.length === 0) {
      renderStatus(usersStatus, "No users found.");
      return;
    }
    renderStatus(usersStatus, "");
    renderUser(usersList, allUsers, handleSelectUser);
  } catch (error) {
    renderStatus(usersStatus, error.message);
  }
}

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = allUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(query) ||
      user.email.toLowerCase().includes(query)
  );

  usersList.replaceChildren();
  if (filtered.length === 0) {
    renderStatus(usersStatus, "No matching users.");
  } else {
    renderStatus(usersStatus, "");
    renderUser(usersList, filtered, handleSelectUser);
  }
});

async function handleSelectUser(user) {
  postsList.replaceChildren();
  todosList.replaceChildren();
  renderStatus(detailsStatus, `Loading posts and todos for ${user.name}...`);

  try {
    const [posts, todos] = await Promise.all([
      getUserPosts(user.id),
      getUserTodos(user.id),
    ]);
    renderStatus(detailsStatus, `Showing details for ${user.name}`);
    renderPost(postsList, posts);
    renderTodos(todosList, todos);
  } catch (error) {
    renderStatus(detailsStatus, error.message);
  }
}

init();