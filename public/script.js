// ==========================
// B.1 - Dados (JSON)
// ==========================
const catalogo = [
    {
        id: 1,
        titulo: "Vingadores",
        tipo: "filme",
        ano: 2012,
        generos: ["ação", "aventura"],
        nota: 9,
        assistido: true
    },
    {
        id: 2,
        titulo: "Breaking Bad",
        tipo: "serie",
        ano: 2008,
        generos: ["drama"],
        nota: 10,
        assistido: true
    },
    {
        id: 3,
        titulo: "Interestelar",
        tipo: "filme",
        ano: 2014,
        generos: ["ficção", "drama"],
        nota: 8.5,
        assistido: false
    },
    {
        id: 4,
        titulo: "Stranger Things",
        tipo: "serie",
        ano: 2016,
        generos: ["terror"],
        nota: 8,
        assistido: true
    },
    {
        id: 5,
        titulo: "Batman",
        tipo: "filme",
        ano: 2022,
        generos: ["ação"],
        nota: 7.5,
        assistido: false
    },
    {
        id: 6,
        titulo: "The Office",
        tipo: "serie",
        ano: 2005,
        generos: ["comedia"],
        nota: 9.2,
        assistido: true
    }
];

// ==========================
// B.2 - Acesso aos dados
// ==========================
console.log(catalogo);

console.log("Primeiro título:", catalogo[0].titulo);

console.log("Último ano:", catalogo[catalogo.length - 1].ano);

if (catalogo[2].generos[1]) {
    console.log("Segundo gênero:", catalogo[2].generos[1]);
} else {
    console.log("Não tem segundo gênero");
}

// ==========================
// B.3 - Iterators
// ==========================

// A) forEach
catalogo.forEach(item => {
    console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

// B) map
const titulosEmCaixaAlta = catalogo.map(item => item.titulo.toUpperCase());
console.log("Títulos em caixa alta:", titulosEmCaixaAlta);

// C) filter
const naoAssistidos = catalogo.filter(item => item.assistido === false);
console.log("Quantidade não assistidos:", naoAssistidos.length);

// D) find
const melhor = catalogo.find(item => item.nota >= 9);

if (melhor) {
    console.log("Top encontrado:", melhor.titulo, melhor.nota);
} else {
    console.log("Nenhum com nota >= 9");
}

// E) reduce
const mediaGeral = catalogo.reduce((acc, item) => acc + item.nota, 0) / catalogo.length;

const assistidos = catalogo.filter(item => item.assistido);
const mediaAssistidos = assistidos.reduce((acc, item) => acc + item.nota, 0) / assistidos.length;

console.log("Média geral:", mediaGeral.toFixed(2));
console.log("Média assistidos:", mediaAssistidos.toFixed(2));

// F) some e every
const temAntigo = catalogo.some(item => item.ano < 2000);
const todosTemGenero = catalogo.every(item => item.generos.length > 0);

console.log("Tem item antes de 2000?", temAntigo);
console.log("Todos têm gênero?", todosTemGenero);

// ==========================
// B.4 - Mostrar na tela
// ==========================
const output = document.getElementById("output");

const total = catalogo.length;
const filmes = catalogo.filter(i => i.tipo === "filme").length;
const series = catalogo.filter(i => i.tipo === "serie").length;

// ranking top 3
const ranking = [...catalogo]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3);

output.innerHTML = `
    <p>Total de itens: ${total}</p>
    <p>Filmes: ${filmes}</p>
    <p>Séries: ${series}</p>
    <p>Não assistidos: ${naoAssistidos.length}</p>
    <p>Média geral: ${mediaGeral.toFixed(2)}</p>

    <h3>Top 3:</h3>
    <ul>
        ${ranking.map(item => `<li>${item.titulo} - ${item.nota}</li>`).join("")}
    </ul>
`;