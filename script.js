// ----- Utilitaires -----
function lireListe(cle) {
  return JSON.parse(localStorage.getItem(cle) || "[]");
}

function sauverListe(cle, liste) {
  localStorage.setItem(cle, JSON.stringify(liste));
}

function formaterEuros(montant) {
  return Number(montant || 0).toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
}

// ----- Page Livres -----
if (document.getElementById("form-livre")) {
  const livres = lireListe("livres");

  function afficherLivres() {
    const tbody = document.getElementById("liste-livres");
    tbody.innerHTML = "";
    let total = 0;

    livres.forEach((livre, index) => {
      total += Number(livre.prix || 0);
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${livre.titre}</td>
        <td>${livre.auteur || ""}</td>
        <td>${livre.pagesTotal}</td>
        <td>${livre.pagesLues || 0}</td>
        <td>${formaterEuros(livre.prix)}</td>
        <td><button data-index="${index}">✕</button></td>`;
      tbody.appendChild(tr);
    });

    document.getElementById("total-livres").textContent = formaterEuros(total);
  }

  document.getElementById("form-livre").addEventListener("submit", (e) => {
    e.preventDefault();
    livres.push({
      titre: document.getElementById("titre").value,
      auteur: document.getElementById("auteur").value,
      pagesTotal: Number(document.getElementById("pages-total").value),
      pagesLues: Number(document.getElementById("pages-lues").value || 0),
      prix: Number(document.getElementById("prix").value || 0),
    });
    sauverListe("livres", livres);
    e.target.reset();
    afficherLivres();
  });

  document.getElementById("liste-livres").addEventListener("click", (e) => {
    if (e.target.dataset.index !== undefined) {
      livres.splice(Number(e.target.dataset.index), 1);
      sauverListe("livres", livres);
      afficherLivres();
    }
  });

  // Recherche ISBN via Open Library
  document.getElementById("btn-isbn").addEventListener("click", async () => {
    const isbn = document.getElementById("isbn").value.trim();
    if (!isbn) return;
    try {
      const rep = await fetch(`https://openlibrary.org/api/books?bibkeys=ISBN:${isbn}&format=json&jscmd=data`);
      const data = (await rep.json())[`ISBN:${isbn}`];
      if (!data) {
        alert("Aucun livre trouvé pour cet ISBN.");
        return;
      }
      document.getElementById("titre").value = data.title || "";
      document.getElementById("auteur").value = data.authors ? data.authors.map(a => a.name).join(", ") : "";
      document.getElementById("pages-total").value = data.number_of_pages || "";
    } catch (err) {
      alert("Erreur lors de la recherche ISBN.");
    }
  });

  afficherLivres();
}

// ----- Page Finance -----
if (document.getElementById("form-depense")) {
  const depenses = lireListe("depenses");

  function afficherDepenses() {
    const tbody = document.getElementById("liste-depenses");
    tbody.innerHTML = "";
    let total = 0;

    depenses.forEach((d, index) => {
      total += Number(d.montant || 0);
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${d.date}</td>
        <td>${d.libelle}</td>
        <td>${d.categorie}</td>
        <td>${formaterEuros(d.montant)}</td>
        <td><button data-index="${index}">✕</button></td>`;
      tbody.appendChild(tr);
    });

    document.getElementById("total-depenses").textContent = formaterEuros(total);
  }

  document.getElementById("form-depense").addEventListener("submit", (e) => {
    e.preventDefault();
    depenses.push({
      libelle: document.getElementById("depense-libelle").value,
      montant: Number(document.getElementById("depense-montant").value),
      date: document.getElementById("depense-date").value,
      categorie: document.getElementById("depense-categorie").value,
    });
    sauverListe("depenses", depenses);
    e.target.reset();
    afficherDepenses();
  });

  document.getElementById("liste-depenses").addEventListener("click", (e) => {
    if (e.target.dataset.index !== undefined) {
      depenses.splice(Number(e.target.dataset.index), 1);
      sauverListe("depenses", depenses);
      afficherDepenses();
    }
  });

  afficherDepenses();
}
