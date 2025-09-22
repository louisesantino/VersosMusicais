function init(SeletorFrase, seletorAutor, seletorAno, seletorBtn, seletorCopiar) {
    const frase = document.querySelector(SeletorFrase);
    const autor = document.querySelector(seletorAutor);
    const ano = document.querySelector(seletorAno);
    const btn = document.querySelector(seletorBtn);
    const btnCopiar = document.querySelector(seletorCopiar);
    const body = document.querySelector('body');

    if (frase && autor && ano && btn && btnCopiar) {
        async function activeApp() {
            try {
                const dadosResponse = await fetch('./phrases.json');
                const dadosJSON = await dadosResponse.json();
                const aleatorio = dadosJSON[Math.floor(Math.random() * dadosJSON.length)];

                frase.innerText = aleatorio.quote;
                autor.innerText = aleatorio.author;
                ano.innerText = `Ano: ${aleatorio.year}`;
                return gradientColor();

            } catch (erro) {
                console.log(erro);
            }
        }

        async function gradientColor() {
            try {
                const colorsResponse = await fetch('./colors.json');
                const colorsJSON = await colorsResponse.json();
                const aleatorioColors = colorsJSON[Math.floor(Math.random() * colorsJSON.length)].color;
                body.style.background = aleatorioColors;
            } catch (erro) {
                console.log(erro);
            }
        }

        btn.addEventListener('click', activeApp);

        btnCopiar.addEventListener('click', () => {
            const texto = `${frase.innerText} — ${autor.innerText} (${ano.innerText})`;
            navigator.clipboard.writeText(texto).then(() => {
                alert("Verso copiado para a área de transferência!");
            });
        });

        activeApp();
    }
}

init('.frase', '.autor', '.ano', '.btn-novo', '.btn-copiar');