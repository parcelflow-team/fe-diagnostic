export function renderStatus(element, message) {
  element.textContent = message;
}

export function renderUser(container, users, SelectUser) {
    container.replaceChildren();
users.forEach((user) => {
    const user1 = document.createElement("p");
    user1.textContent = `${user.name} (${user.email})`;
    user1.addEventListener("click", () => SelectUser(user));
    container.appendChild(user1);
});
}

export function renderPost (container, posts) {
container.replaceChildren();
posts.forEach((post) => {
    const postDiv = document.createElement("div");
    postDiv.textContent = `${post.title} (${post.body})`;
    container.appendChild(postDiv);
});
}

export function renderTodos (container, todos) {
container.replaceChildren();
todos.forEach((todo) => {
    const todoItem = document.createElement("p");
todoItem.textContent = `${todo.completed ? "[Done]" : "[Pending]"} ${todo.title}`;
    container.appendChild(todoItem);
  });
}