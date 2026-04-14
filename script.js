const API_KEY = "edf7aae2";

async function buscarSerie() {

    const nomeSerie = document.getElementById("inputSerie").value;

    if (!nomeSerie) {
        alert("Digite o nome da série!");
        return;
    }

    document.getElementById("loading").innerText = "Carregando...";
    document.getElementById("matriz").innerHTML = "";

    try {

        // 🔹 Buscar dados da série
        const res = await fetch(`https://www.omdbapi.com/?t=${nomeSerie}&apikey=${API_KEY}`);
        const dados = await res.json();

        if (dados.Response === "False") {
            alert("Série não encontrada!");
            document.getElementById("loading").innerText = "";
            return;
        }

        document.getElementById("titulo").innerText = dados.Title;
        document.getElementById("poster").src = dados.Poster;

        const totalTemporadas = parseInt(dados.totalSeasons);
        const matriz = document.getElementById("matriz");

        // 🔹 Loop nas temporadas
        for (let t = 1; t <= totalTemporadas; t++) {

            const resTemp = await fetch(`https://www.omdbapi.com/?t=${nomeSerie}&Season=${t}&apikey=${API_KEY}`);
            const dadosTemp = await resTemp.json();

            const linha = document.createElement("div");
            linha.classList.add("linha");

            // 🔹 Loop episódios
            for (let ep of dadosTemp.Episodes) {

                const nota = parseFloat(ep.imdbRating);

                const celula = document.createElement("div");
                celula.classList.add("celula");

                celula.innerText = ep.imdbRating;

                // 🎨 Cor baseada na nota
                if (nota >= 8) {
                    celula.classList.add("verde");
                } else if (nota >= 6) {
                    celula.classList.add("amarelo");
                } else {
                    celula.classList.add("vermelho");
                }

                linha.appendChild(celula);
            }

            matriz.appendChild(linha);
        }

    } catch (erro) {
        alert("Erro ao buscar dados!");
        console.log(erro);
    }

    document.getElementById("loading").innerText = "";
}