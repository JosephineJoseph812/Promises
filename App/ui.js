

export function renderUsers(users) {
  const select = document.getElementById("users");
  select.innerHTML = users.map(u =>
    `<option value="${u.id}">${u.name}</option>`
  ).join("");
}

export function renderPosts(posts) {
  const container = document.getElementById("posts");

  if (posts.length === 0) {
    container.innerHTML = `<div class="alert alert-warning">No Posts Found</div>`;
    return;
  }

  container.innerHTML = posts.map(p => `
    <div class="col-md-4">
      <div class="card mb-3">
        <div class="card-body">
          <h5>${p.title}</h5>
          <p>${p.body}</p>
        </div>
      </div>
    </div>
  `).join("");
}

export function showAlert(message) {
  const alertBox = document.getElementById("alert");
  alertBox.innerHTML =
    `<div class="alert alert-danger">${message}</div>`;
}

export function setLoading(isLoading) {
  const loader = document.getElementById("loader");
  loader.style.display = isLoading ? "block" : "none";
}