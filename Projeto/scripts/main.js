const caminhoCopas = "images/copas/";
const caminhoCoringas = "images/coringas/";
const caminhoEspadas = "images/espadas/";
const caminhoOuros = "images/ouros/";
const caminhoPaus = "images/paus/";

const raioBordaCarta = '5px'; //  carta border radius
const larguraCarta = '128px'; // carta width
const alturaCarta = '240px'; // carta height

const btnDraw = document.getElementById('btnDraw');
const btnHold = document.getElementById('btnHold');
const btnRestart = document.getElementById('btnRestart');

const baralho = [
    { naipe: 'copas', abrev: 'c' },
    { naipe: 'paus', abrev: 'p' },
    { naipe: 'ouros', abrev: 'o' },
    { naipe: 'espadas', abrev: 'e' },
];

const valoresCartas = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

let cartasCoringa = ['cazum', 'godenot', 'felps', 'alanzoka'];
let quantidadeCoringas = cartasCoringa.length;

let jogadorSegurou = false;
let botSegurou = false;

let quantidadeCartasJogador = 0;
let quantidadeCartasBot = 0;

let maoJogador = [];
let maoBot = [];

let pontosJogador = 0;
let pontosBot = 0;

let valorCoringaG = gerarNumeroAleatorio(6) + 1;
let valorCoringaA = gerarNumeroAleatorio(10) + 1;

// DEBUG

//console.log(valorCoringaG);
//console.log(valorCoringaA);

/* function mostrarMao(valor) {
    if (valor == 1) {
        maoJogador.forEach(function (carta) {
            console.log("mão : " + carta);
        });
    }

    if (valor == 0) {
        maoBot.forEach(function (carta) {
            console.log("mão bot: " + carta);
        });
    }
}
 */

//  FUNÇÕES JOGO

function gerarNumeroAleatorio(maximo) {
    return Math.floor(Math.random() * maximo);
}

function botJoga() {
    if (quantidadeCartasBot < 5 && !botSegurou) {
        const cartaSelecionada = selecionarCarta(0);

        //----- padrao da carta bot
        cartaSelecionada.style.width = larguraCarta;
        cartaSelecionada.style.height = alturaCarta;
        cartaSelecionada.style.borderRadius = raioBordaCarta;
        cartaSelecionada.style.backgroundColor = 'white';
        cartaSelecionada.style.transform = 'scaleY(-1)';
        // --------------------

        const posicao = document.getElementById('b_c_' + quantidadeCartasBot);
        posicao.appendChild(cartaSelecionada);

        quantidadeCartasBot++;
    }

    calcularPontos();

    if (pontosBot >= 16) {
        botSegurou = true;
        document.getElementById('b_isHold').innerText = 'HOLD';
    }

    // DEBUG
    /* mostrarMao(0);
    if (quantidadeCartasBot == 5) {
        botSegurou = true;
        document.getElementById('b_isHold').innerText = 'HOLD';
    } */

    verificarFimJogo();
    if (!botSegurou && jogadorSegurou) botJoga();
}

function calcularPontos() {
    let coringaJogador = false;
    let coringaBot = false;

    pontosJogador = 0;
    pontosBot = 0;

    maoBot.forEach(carta => {
        if (isNaN(carta)) {
            if (carta == 'A' || carta == 'J' || carta == 'Q' || carta == 'K') {
                pontosBot += 10;
            } else {
                switch (carta) {
                    case 'cazum':
                        coringaBot = true;
                        break;
                    case 'felps':
                        const mesa = document.getElementById('mesa');
                        mesa.style.backgroundImage = "url('images/Felps_Real.png')";
                        pontosBot += 5;
                        break;
                    case 'godenot':
                        pontosBot += valorCoringaG;
                        pontosJogador -= valorCoringaG;
                        break;
                    case 'alanzoka':
                        pontosBot += valorCoringaA;
                        break;
                    default:
                        console.log("ERRO CALCULO PONTOS CORINGAS");
                        break;
                }
            }
        } else {
            pontosBot += parseInt(carta);
        }
    });
    if (pontosBot > 21) {
        maoBot.forEach(carta => {
            if (carta == 'A' && pontosBot > 21) {
                pontosBot -= 9;
            }
        });
    }

    maoJogador.forEach(carta => {
        if (isNaN(carta)) {
            if (carta == 'A' || carta == 'J' || carta == 'Q' || carta == 'K') {
                pontosJogador += 10;
            } else {
                switch (carta) {
                    case 'cazum':
                        coringaJogador = true;
                        break;
                    case 'felps':
                        const mesa = document.getElementById('mesa');
                        mesa.style.backgroundImage = "url('images/Felps_Real.png')";
                        pontosJogador += 5;
                        break;
                    case 'godenot':
                        pontosJogador += valorCoringaG;
                        pontosBot -= valorCoringaG;
                        break;
                    case 'alanzoka':
                        pontosJogador += valorCoringaA;
                        break;
                    default:
                        console.log("ERRO CALCULO PONTOS CORINGAS");
                        break;
                }
            }
        } else {
            pontosJogador += parseInt(carta);
        }
    });

    if (coringaBot) {
        pontosBot = Math.floor(pontosBot * 0.8);
        pontosBot += 8;
        pontosJogador = Math.ceil(pontosJogador * 0.8);
    }

    if (coringaJogador) {
        pontosJogador = Math.floor(pontosJogador * 0.8);
        pontosJogador += 8;
        pontosBot = Math.ceil(pontosBot * 0.8);
    }

    if (pontosBot > 21) {
        maoBot.forEach(carta => {
            if (carta == 'A' && pontosBot > 21) {
                pontosBot -= 9;
            }
        });
    }

    if (pontosJogador > 21) {
        maoJogador.forEach(carta => {
            if (carta == 'A' && pontosJogador > 21) {
                pontosJogador -= 9;
            }
        });
    }

    const placarJogador = document.getElementById('placar_p');
    const placarBot = document.getElementById('placar_b');

    placarJogador.innerText = pontosJogador;
    placarBot.innerText = pontosBot;
}

function verificarFimJogo() {
    if (jogadorSegurou && botSegurou) {
        const resultado = document.getElementById('resultado');
        const mensagemResultado = document.getElementById('msgm_res');

        if (pontosJogador <= 21) {
            resultado.innerText = "VITÓRIA!";
            if (pontosBot < pontosJogador) {
                mensagemResultado.innerText = "Jogador fez mais pontos!";
            }

            if (pontosBot > pontosJogador) {
                if (pontosBot > 21) {
                    mensagemResultado.innerText = "Bot fez mais de 21 pontos!";
                } else if (pontosBot == 21) {
                    resultado.innerText = "DERROTA!";
                    mensagemResultado.innerText = "Bot fez 21 pontos!";
                } else {
                    resultado.innerText = "DERROTA!";
                    mensagemResultado.innerText = "Bot fez mais pontos!";
                }
            }

            if (pontosJogador == 21) {
                mensagemResultado.innerText = "Jogador fez 21 pontos!";
            }

            if (pontosBot == pontosJogador) {
                resultado.innerText = "EMPATE!";
                mensagemResultado.innerText = "Ambos fizeram a mesma quantidade de pontos!";
            }
        } else {
            resultado.innerText = "DERROTA!";
            if (pontosBot <= 21) {
                mensagemResultado.innerText = "Jogador fez mais de 21 pontos!";

                if (pontosBot > pontosJogador) mensagemResultado.innerText = "Bot fez mais pontos!";
                if (pontosBot == 21) mensagemResultado.innerText = "Bot fez 21 pontos!";
            }

            if (pontosBot > 21) {
                resultado.innerText = "EMPATE!";
                mensagemResultado.innerText = "Ambos fizeram mais de 21 pontos!";
            }
        }

        document.getElementById('overlay').style.display = 'block';
        document.getElementById('telaFim').style.display = 'block';
    }
}

function selecionarCarta(jogando) {
    const cartaSelecionada = document.createElement('img');
    let naipe = gerarNumeroAleatorio(5);
    if (quantidadeCoringas == 0) naipe = gerarNumeroAleatorio(4);
    if (naipe != 4) {
        let carta = gerarNumeroAleatorio(13);
        switch (naipe) {
            case 0:
                cartaSelecionada.src = caminhoCopas + valoresCartas[carta] + '.png';
                break;
            case 1:
                cartaSelecionada.src = caminhoEspadas + valoresCartas[carta] + '.png';
                break;
            case 2:
                cartaSelecionada.src = caminhoOuros + valoresCartas[carta] + '.png';
                break;
            case 3:
                cartaSelecionada.src = caminhoPaus + valoresCartas[carta] + '.png';
                break;
        }
        if (jogando == 1) {
            maoJogador[quantidadeCartasJogador] = valoresCartas[carta];
        } else {
            maoBot[quantidadeCartasBot] = valoresCartas[carta];
        }
    } else {
        let carta = gerarNumeroAleatorio(quantidadeCoringas);
        let aux;

        if (jogando == 1) {
            maoJogador[quantidadeCartasJogador] = cartasCoringa[carta];
        } else {
            maoBot[quantidadeCartasBot] = cartasCoringa[carta];
        }

        cartaSelecionada.src = caminhoCoringas + cartasCoringa[carta] + '.png';

        aux = cartasCoringa[quantidadeCoringas - 1];
        cartasCoringa[quantidadeCoringas - 1] = cartasCoringa[carta];
        cartasCoringa[carta] = aux;
        quantidadeCoringas--;
    }

    return cartaSelecionada;
}

//  FUNÇÕES BOTOES

function tirarCarta() {
    if (quantidadeCartasJogador < 5) {
        const cartaSelecionada = selecionarCarta(1);

        //----- padrao da carta
        cartaSelecionada.style.width = larguraCarta;
        cartaSelecionada.style.height = alturaCarta;
        cartaSelecionada.style.borderRadius = raioBordaCarta;
        cartaSelecionada.style.backgroundColor = 'white';
        // --------------------

        const posicao = document.getElementById('p_c_' + quantidadeCartasJogador);
        posicao.appendChild(cartaSelecionada);

        quantidadeCartasJogador++;

        // DEBUG
        // mostrarMao(1);

        calcularPontos();
    }
    if (quantidadeCartasJogador == 5) segurarCarta();

    verificarFimJogo();
    if (!botSegurou) botJoga();
}

function segurarCarta() {
    jogadorSegurou = true;
    document.getElementById('p_isHold').innerText = 'HOLD';
    calcularPontos();

    btnDraw.disabled = true;
    btnHold.disabled = true;

    btnHold.classList.replace('btnhold', 'btnhold_des');
    btnDraw.classList.replace('btndraw', 'btndraw_des');

    if (!botSegurou) {
        botJoga();
    } else {
        verificarFimJogo();
    }
}

function reiniciarJogo() {
    location.reload();
}

document.addEventListener('DOMContentLoaded', function () {
    btnDraw.addEventListener('click', tirarCarta);
    btnHold.addEventListener('click', segurarCarta);
    btnRestart.addEventListener('click', reiniciarJogo);
});
