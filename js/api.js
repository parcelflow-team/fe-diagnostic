const BASE_URL = "https://jsonplaceholder.typicode.com";
async function fetchAll(end) {
let response;
try{
    response = await fetch(`${BASE_URL}${end}`);
  } catch (error) {
    throw new Error("Network error: Please check your internet connection.");
  }

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

export function getUsers() {
  return fetchAll("/users");
}

export function getUserPosts(userId) {
  return fetchAll(`/users/${userId}/posts`);
}

export function getUserTodos(userId) {
  return fetchAll(`/users/${userId}/todos`);
}