document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================================================
    // 1. ALTERNADOR DE MODO CLARO / ESCURO
    // ==========================================================================
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;

    themeToggle.addEventListener("click", () => {
        if (body.classList.contains("light-mode")) {
            body.classList.remove("light-mode");
            body.classList.add("dark-mode");
            themeToggle.textContent = "☀️";
        } else {
            body.classList.remove("dark-mode");
            body.classList.add("light-mode");
            themeToggle.textContent = "🌓";
        }
    });

    // ==========================================================================
    // 2. RENDERIZAÇÃO DO GRÁFICO DINÂMICO DE ESTATÍSTICAS
    // ==========================================================================
    const chartContainer = document.getElementById("activityChart");
    const chartData = [
        { label: "Semana 1", value: 15 },
        { label: "Semana 4", value: 30 },
        { label: "Semana 8", value: 45 },
        { label: "Semana 12+", value: 65 }
    ];

    chartData.forEach(item => {
        const barWrapper = document.createElement("div");
        barWrapper.classList.add("chart-bar-wrapper");

        const bar = document.createElement("div");
        bar.classList.add("chart-bar");
        // A altura começa zerada para animar de baixo para cima ao carregar
        bar.style.height = "0%"; 

        const valueSpan = document.createElement("span");
        valueSpan.classList.add("chart-value");
        valueSpan.textContent = `-${item.value}%`;

        const labelSpan = document.createElement("span");
        labelSpan.classList.add("chart-label");
        labelSpan.textContent = item.label;

        bar.appendChild(valueSpan);
        barWrapper.appendChild(bar);
        barWrapper.appendChild(labelSpan);
        chartContainer.appendChild(barWrapper);

        // Define a altura correta com um minúsculo delay para disparar a transição CSS
        setTimeout(() => {
            bar.style.height = `${item.value * 1.3}%`; // Escalonamento visual
        }, 200);
    });

    // ==========================================================================
    // 3. FERRAMENTA 1: CALCULADORA DE IMC INTERATIVA GERAL
    // ==========================================================================
    const btnCalc = document.getElementById("btn-calc");
    const resultDisplay = document.getElementById("calc-result");

    btnCalc.addEventListener("click", () => {
        const weight = parseFloat(document.getElementById("weight").value);
        const heightCm = parseFloat(document.getElementById("height").value);

        if (!weight || !heightCm || weight <= 0 || heightCm <= 0) {
            resultDisplay.innerHTML = "<strong>Por favor, preencha valores válidos.</strong>";
            return;
        }

        const heightM = heightCm / 100;
        const imc = (weight / (heightM * heightM)).toFixed(1);
        let classificacao = "";
        let recomendacao = "";

        if (imc < 18.5) {
            classificacao = "Abaixo do peso recomendado";
            recomendacao = "Foco em treinos de força (Hipertrofia) combinados com superávit calórico controlado.";
        } else if (imc >= 18.5 && imc < 25) {
            classificacao = "Peso Saudável";
            recomendacao = "Excelente! Mantenha a consistência com treinos mistos de força e condicionamento aeróbico.";
        } else if (imc >= 25 && imc < 30) {
            classificacao = "Sobrepeso";
            recomendacao = "Recomendado mesclar atividades metabólicas de alta intensidade (HIIT) e musculação estruturada.";
        } else {
            classificacao = "Obesidade";
            recomendacao = "Foco inicial em atividades de baixo impacto articular e regularidade moderada.";
        }

        resultDisplay.innerHTML = `
            <strong>Seu IMC: ${imc} (${classificacao})</strong><br>
            <span style="font-size: 0.9rem; display:inline-block; margin-top:8px; color: var(--text-secondary);">
                <strong>Sugestão Apex:</strong> ${recomendacao}
            </span>
        `;
    });

    // ==========================================================================
    // 4. FERRAMENTA 2: COMPARADOR DE OBJETIVOS E PLANOS
    // ==========================================================================
    const selectGoal = document.getElementById("select-goal");
    const compareResult = document.getElementById("compare-result");

    const comparativos = {
        perda: {
            frequencia: "3 a 4x por semana",
            Metodologia: "Circuitos Dinâmicos & Déficit Guiado",
            TempoMedio: "45 minutos por sessão"
        },
        ganho: {
            frequencia: "4 a 5x por semana",
            Metodologia: "Sobrecarga Progressiva & Descanso Estruturado",
            TempoMedio: "60 minutos por sessão"
        },
        longevidade: {
            frequencia: "3x por semana de forma contínua",
            Metodologia: "Mobilidade, Força Funcional & Cardio regenerativo",
            TempoMedio: "40 minutos por sessão"
        }
    };

    function atualizarComparador() {
        const valor = selectGoal.value;
        const dados = comparativos[valor];

        compareResult.innerHTML = `
            <p><strong>Frequência Ideal:</strong> ${dados.frequencia}</p>
            <p><strong>Estratégia Base:</strong> ${dados.Metodologia}</p>
            <p style="margin-top:5px;"><strong>Duração Média:</strong> ${dados.TempoMedio}</p>
        `;
    }

    selectGoal.addEventListener("change", atualizarComparador);
    atualizarComparador(); // Inicializa o comparador com o primeiro valor

    // ==========================================================================
    // 5. CONTADORES NUMÉRICOS ANIMADOS
    // ==========================================================================
    const counters = document.querySelectorAll(".counter-num");
    let countersAnimated = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const updateCount = () => {
                const current = +counter.innerText;
                // Ajusta a velocidade incrementando proporcionalmente
                const increment = Math.ceil(target / 40); 

                if (current < target) {
                    counter.innerText = current + increment > target ? target : current + increment;
                    setTimeout(updateCount, 30);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    // ==========================================================================
    // 6. ANIMAÇÕES DE SCROLL (REVELAÇÃO GRADUAL) E BOTÃO TOP
    // ==========================================================================
    const scrollElements = document.querySelectorAll(".scroll-anim");
    const backToTopBtn = document.getElementById("back-to-top");

    const elementInView = (el, divisor = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / divisor);
    };

    const displayScrollElement = (element) => {
        element.classList.add("active");
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.15)) {
                displayScrollElement(el);
            }
        });

        // Dispara os contadores especificamente se a seção de fatos estiver visível
        const curiosidadesSec = document.getElementById("curiosidades");
        if (!countersAnimated && elementInView(curiosidadesSec, 1)) {
            animateCounters();
            countersAnimated = true;
        }

        // Exibe ou oculta o botão Voltar ao Topo
        if (window.scrollY > 400) {
            backToTopBtn.style.display = "flex";
        } else {
            backToTopBtn.style.display = "none";
        }
    };

    // Botão Voltar ao Topo Evento
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Iniciar monitoramento do Scroll
    window.addEventListener("scroll", () => {
        handleScrollAnimation();
    });

    // Executa uma vez no load inicial para mostrar os elementos que já estão no topo da tela
    handleScrollAnimation();
});
