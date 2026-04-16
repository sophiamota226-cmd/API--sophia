const piadaElemento = document.getElementById("piada");
const botao = document.getElementById("botao");

function carregarPiada() {
    fetch(https://official-joke-api.appspot.com/random__joke')
        .then(res=>.json())// converten para JSON
        .then(dados=> {
            piadaElemento.textContent = ${dados.setup} - ${dados.puchline};
         })
         .catch(() => {
            piadaElemento.textContent = "Ops! Não consegui carregar a piada.';
            });
        }

        botao.addEventListener("click, carregarPiada);
            //Mostra uma piada ao abrir o site
            carregarPiada();
