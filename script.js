// Função para entrar no site e dar play em tudo
function começarSite() {
    const overlay = document.getElementById('overlay');
    const musica = document.getElementById('musica-tema');
    const video = document.getElementById('video-momento');
    const btnMusica = document.getElementById('btn-musica');

    // FORÇAR VOLTAR PARA O TOPO (AQUI O SEGREDO)
    window.scrollTo(0, 0);

    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.style.display = 'none';
        // Garantir que o scroll suba mesmo se o navegador tentar "lembrar" a posição
        document.documentElement.scrollTop = 0;
    }, 1000);

    musica.currentTime = 10; 
    musica.play().then(() => {
        btnMusica.innerHTML = "⏸️";
    }).catch(err => console.log("Erro áudio:", err));

    if(video) video.play();
}

// ADICIONE ISSO TAMBÉM NO FINAL DO ARQUIVO:
window.onbeforeunload = function () {
    window.scrollTo(0, 0);
};

// Digitação
function digitarTexto(elemento) {
    const texto = elemento.getAttribute('data-texto');
    let i = 0;
    elemento.innerHTML = "";
    const velocidade = elemento.classList.contains('texto-animado-lento') ? 70 : 40;
    
    function frame() {
        if (i < texto.length) {
            elemento.innerHTML += texto.charAt(i);
            i++;
            setTimeout(frame, velocidade);
        }
    }
    frame();
}

// Observador para scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const p = entry.target.querySelector('.texto-animado, .texto-animado-lento');
            if (p && !p.dataset.feito) {
                digitarTexto(p);
                p.dataset.feito = "true";
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.momento').forEach(m => observer.observe(m));

// Corações
function criarCoracoes() {
    let container = document.querySelector('.coracoes-bg') || document.createElement('div');
    if (!container.classList.contains('coracoes-bg')) {
        container.className = 'coracoes-bg';
        document.body.appendChild(container);
    }
    const coracao = document.createElement('div');
    coracao.className = 'coracao';
    coracao.innerHTML = '❤️';
    coracao.style.left = Math.random() * 100 + 'vw';
    coracao.style.fontSize = (Math.random() * 10 + 15) + 'px';
    coracao.style.animationDuration = (Math.random() * 3 + 4) + 's';
    container.appendChild(coracao);
    setTimeout(() => coracao.remove(), 6000);
}
setInterval(criarCoracoes, 500);

// Barra de Progresso
window.onscroll = function() {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("barra").style.width = scrolled + "%";
};

// Toggle Música Manual
function toggleMusica() {
    const musica = document.getElementById('musica-tema');
    const btn = document.getElementById('btn-musica');
    if (musica.paused) {
        musica.play();
        btn.innerHTML = "⏸️";
    } else {
        musica.pause();
        btn.innerHTML = "🎵";
    }
}

