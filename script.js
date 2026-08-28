document.addEventListener("DOMContentLoaded", function () {

    const projetos = document.querySelectorAll(".projeto-foto");

    projetos.forEach(function (projeto) {

        const fotos = projeto.querySelectorAll(".slide");

        let atual = 0;

        setInterval(function () {

            fotos[atual].classList.remove("ativo");

            atual = atual + 1;

            if (atual >= fotos.length) {
                atual = 0;
            }

            fotos[atual].classList.add("ativo");

        }, 3000);

    });

});