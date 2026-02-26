import { getUsers, getPostsByUser } from "./api.js";
import { renderUsers, renderPosts, showAlert, setLoading } from "./ui.js";
import { state, applyFilter } from "./state.js";

function init() {
  setLoading(true);

  getUsers()
    .then(users => {
      renderUsers(users);
      state.selectedUserId = users[0].id;
      return getPostsByUser(state.selectedUserId);
    })
    .then(posts => {
      state.posts = posts;
      renderPosts(posts);
    })
    .catch(err => {
      showAlert(err.message);
    })
    .finally(() => {
      setLoading(false);
    });
}

document.getElementById("users").addEventListener("change", e => {
  state.selectedUserId = e.target.value;

  setLoading(true);

  getPostsByUser(state.selectedUserId)
    .then(posts => {
      state.posts = posts;
      renderPosts(posts);
    })
    .catch(err => showAlert(err.message))
    .finally(() => setLoading(false));
});

document.getElementById("search").addEventListener("input", e => {
  state.searchText = e.target.value;
  const filtered = applyFilter(state.posts, state.searchText);
  renderPosts(filtered);
});

init();