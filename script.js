document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("form-simulador");
    const resultado = document.getElementById("resultado");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const areaTotal = parseFloat(
            document.getElementById("area-total").value
        );
        const areaPreservada = parseFloat(
            document.getElementById("area-preservada").value
        );

        // Validações
        if (!nome) {
            mostrarResultado(
                "Por favor, informe o nome do produtor ou aluno.",
                "critico"
            );
            return;
        }

        if (areaTotal <= 0 || isNaN(areaTotal)) {
            mostrarResultado(
                "A área total deve ser maior que zero.",
                "critico"
            );
            return;
        }

        if (
            areaPreservada < 0 ||
            isNaN(areaPreservada) ||
            areaPreservada > areaTotal
        ) {
            mostrarResultado(
                "A área preservada deve ser válida e não pode ser maior que a área total.",
                "critico"
            );
            return;
        }

        // Cálculo do percentual preservado
        const percentual = (areaPreservada / areaTotal) * 100;

        let classe = "";
        let mensagem = "";
        let emoji = "";

        if (percentual >= 30) {
            classe = "sustentavel";
            emoji = "🌳";
            mensagem = `
                <h3>${emoji} Excelente equilíbrio ambiental!</h3>
                <p><strong>${nome}</strong>, sua propriedade possui
                <strong>${percentual.toFixed(1)}%</strong> da área preservada.</p>
                <p>Você demonstra um ótimo compromisso com a conservação dos recursos naturais e com a sustentabilidade do agro.</p>
            `;
        } else if (percentual >= 20) {
            classe = "moderado";
            emoji = "🌱";
            mensagem = `
                <h3>${emoji} Nível aceitável de preservação</h3>
                <p><strong>${nome}</strong>, sua propriedade possui
                <strong>${percentual.toFixed(1)}%</strong> da área preservada.</p>
                <p>Você está no caminho certo, mas ainda há oportunidades para ampliar a proteção ambiental.</p>
            `;
        } else {
            classe = "critico";
            emoji = "⚠️";
            mensagem = `
                <h3>${emoji} Atenção necessária</h3>
                <p><strong>${nome}</strong>, sua propriedade possui apenas
                <strong>${percentual.toFixed(1)}%</strong> da área preservada.</p>
                <p>É recomendável investir na recuperação de áreas verdes e matas ciliares para garantir água e solo fértil no futuro.</p>
            `;
        }

        resultado.classList.remove(
            "escondido",
            "sustentavel",
            "moderado",
            "critico"
        );

        resultado.classList.add(classe);
        resultado.innerHTML = mensagem;

        // Rolagem suave até o resultado
        resultado.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    });

    function mostrarResultado(texto, classe) {
        resultado.classList.remove(
            "escondido",
            "sustentavel",
            "moderado",
            "critico"
        );

        resultado.classList.add(classe);
        resultado.innerHTML = `<p>${texto}</p>`;
    }
});