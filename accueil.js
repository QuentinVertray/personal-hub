// ----- Page Accueil -----
if (document.getElementById("nb-livres")) {
  const livres = lireListe("livres");
  const depenses = lireListe("depenses");

  // Statistiques
  const nbLivres = livres.length;
  const pagesLues = livres.reduce((s, l) => s + Number(l.pagesLues || 0), 0);
  const totalLivres = livres.reduce((s, l) => s + Number(l.prix || 0), 0);

  document.getElementById("nb-livres").textContent = nbLivres;
  document.getElementById("nb-pages").textContent = pagesLues;
  document.getElementById("total-livres").textContent = formaterEuros(totalLivres);

  // To-do (stockées dans localStorage sous la clé "todos")
  const todos = lireListe("todos");

  function afficherTodos() {
    const ul = document.getElementById("liste-todo");
    ul.innerHTML = "";
    todos.forEach((t, index) => {
      const li = document.createElement("li");
      li.innerHTML = `<label><input type="checkbox" data-index="${index}" ${t.fait ? "checked" : ""}> <span class="${t.fait ? "fait" : ""}">${t.texte}</span></label>
        <button data-supprimer="${index}">✕</button>`;
      ul.appendChild(li);
    });
  }

  document.getElementById("form-todo").addEventListener("submit", (e) => {
    e.preventDefault();
    todos.push({ texte: document.getElementById("todo-texte").value, fait: false });
    sauverListe("todos", todos);
    e.target.reset();
    afficherTodos();
  });

  document.getElementById("liste-todo").addEventListener("click", (e) => {
    if (e.target.dataset.supprimer !== undefined) {
      todos.splice(Number(e.target.dataset.supprimer), 1);
      sauverListe("todos", todos);
      afficherTodos();
    } else if (e.target.dataset.index !== undefined) {
      const i = Number(e.target.dataset.index);
      todos[i].fait = e.target.checked;
      sauverListe("todos", todos);
      afficherTodos();
    }
  });

  afficherTodos();
}
