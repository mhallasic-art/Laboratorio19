const API = "https://pokeapi.co/api/v2/pokemon/";

// ===============================
// 3) Pedir ID y mostrar nombre
// ===============================
function ej3() {
const id = prompt("Ingrese ID del Pokémon");

fetch(API + id)
.then(r => r.json())
.then(data => {
document.getElementById("card").innerHTML = `
<h2>${data.name.toUpperCase()}</h2>
<p><strong>ID:</strong> ${data.id}</p>
`;
})
.catch(() => {
card.innerHTML = "<h3>Error: Pokémon no encontrado</h3>";
});
}

// ===============================
// 4) Pikachu (.then)
// ===============================
function ej4() {
fetch(API + "pikachu")
.then(r => r.json())
.then(data => {
document.getElementById("card").innerHTML = `
<h2>Pikachu</h2>
<p><strong>Altura:</strong> ${data.height}</p>
<p><strong>Peso:</strong> ${data.weight}</p>
`;
});
}

// ===============================
// 5) Pikachu async/await
// ===============================
async function ej5() {
const card = document.getElementById("card");
const res = await fetch(API + "pikachu");
const d = await res.json();


card.innerHTML = `
<h2>Pikachu</h2>
<p><strong>Altura:</strong> ${d.height}</p>
<p><strong>Peso:</strong> ${d.weight}</p>
`;
}

// ===============================
// 6) Sprite Charizard
// ===============================
async function ej6() {
const res = await fetch(API + "charizard");
const d = await res.json();

document.getElementById("card").innerHTML = `
<h2>${d.name.toUpperCase()}</h2>
<img src="${d.sprites.front_default}">
`;
}

// ===============================
// 7) Listar primeros 20 Pokémon
// ===============================
async function ej7() {
const res = await fetch(API + "?limit=20");
const d = await res.json();

document.getElementById("card").innerHTML =
d.results.map(p => p.name).join("<br>");
}

// ===============================
// 8) Pokémon aleatorio
// ===============================

async function ej8() {
const id = Math.floor(Math.random() * 898) + 1;
const res = await fetch(API + id);
const d = await res.json();

document.getElementById("card").innerHTML = `
<h2>${d.name.toUpperCase()}</h2>
<p>ID: ${d.id}</p>
`;
}

// ===============================
// 9) Buscador visual
// ===============================

async function ej9() {
const val = document.getElementById("buscar9").value.toLowerCase();
const card = document.getElementById("card9");

try {
const res = await fetch(API + val);
const d = await res.json();

card.innerHTML = `
<h2>${d.name.toUpperCase()}</h2>
<img src="${d.sprites.front_default}">
<p><strong>ID:</strong> ${d.id}</p>
<p><strong>Peso:</strong> ${d.weight}</p>
<p><strong>Altura:</strong> ${d.height}</p>
<p><strong>Habilidades:</strong> ${d.abilities.map(a => a.ability.name).join(", ")}</p>
`;
} catch {
card.innerHTML = "<h3>No encontrado</h3>";
  }
}

// ===============================
// 10) Pokémon 1 al 10
// ===============================
async function cargar10() {
const cont = document.getElementById("lista10");

for (let i = 1; i <= 10; i++) {
const res = await fetch(API + i);
const d = await res.json();

cont.innerHTML += `
<div class="card">
<h3>${d.name}</h3>
<img src="${d.sprites.front_default}">
<p>ID: ${d.id}</p>
</div>
`;
  }
}
cargar10();

// ===============================
// 11) Mostrar tipos
// ===============================
async function ej11() {
const val = document.getElementById("buscar11").value;
const card = document.getElementById("card11");

try {
const res = await fetch(API + val);
const d = await res.json();

card.innerHTML = `
<h2>${d.name}</h2>
<img src="${d.sprites.front_default}">
<p>Tipos: ${d.types.map(t => t.type.name).join(", ")}</p>
`;
} catch {
card.innerHTML = "<h3>No encontrado</h3>";
  }
}

// ===============================
// 12–13) Mostrar stats
// ===============================
async function ej13() {
const val = document.getElementById("buscar13").value;
const cont = document.getElementById("stats13");

try {
const res = await fetch(API + val);
const d = await res.json();

cont.innerHTML = `
<h2>${d.name}</h2>
<img src="${d.sprites.front_default}">
<table>
${d.stats
.map(s => `<tr><td>${s.stat.name}</td><td>${s.base_stat}</td></tr>`)
.join("")}
</table>
`;
} catch {
cont.innerHTML = "<h3>Error</h3>";
  }
}

// ===============================
// 14) Carrousel 1–12
// ===============================
let lista12 = [];
let page = 0;

async function cargar12() {
for (let i = 1; i <= 12; i++) {
const res = await fetch(API + i);
lista12.push(await res.json());
}
renderPage();
}

function renderPage() {
const cont = document.getElementById("carousel");
cont.innerHTML = "";

const slice = lista12.slice(page * 3, page * 3 + 3);


slice.forEach(p => {
cont.innerHTML += `
<div class="card">
<h3>${p.name}</h3>
<img src="${p.sprites.front_default}">
<p>ID: ${p.id}</p>
</div>
    `;
  });
}

function nextPage() {
if ((page + 1) * 3 < lista12.length) page++;
renderPage();
}

function prevPage() {
if (page > 0) page--;
renderPage();
}

cargar12();