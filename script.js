// ==============================
// 1. CALCULADORA DE DESCONTOS
// ==============================
function calcularDesconto(precoOriginal, percentualDesconto) {
    const valorDesconto = precoOriginal * (percentualDesconto / 100);
    const precoFinal = precoOriginal - valorDesconto;
    return {
        economizado: valorDesconto,
        final: precoFinal
    };
}

function ferramentaDescontos() {
    const preco = Number(prompt("Informe o preço original do produto:"));
    const desconto = Number(prompt("Informe o percentual de desconto:"));

    if (isNaN(preco) || isNaN(desconto) || preco <= 0 || desconto < 0) {
        alert("Valores inválidos! Tente novamente.");
        return;
    }

    const resultado = calcularDesconto(preco, desconto);

    alert(
        `=== CALCULADORA DE DESCONTOS ===\n` +
        `Preço original: R$ ${preco.toFixed(2)}\n` +
        `Desconto: ${desconto}%\n` +
        `Valor economizado: R$ ${resultado.economizado.toFixed(2)}\n` +
        `Preço final: R$ ${resultado.final.toFixed(2)}`
    );
}

// ==============================
// 2. CALCULADORA DE PARCELAS
// ==============================
function calcularParcela(valorTotal, qtdParcelas) {
    return valorTotal / qtdParcelas;
}

function ferramentaParcelas() {
    const total = Number(prompt("Informe o valor total da compra:"));
    const parcelas = Number(prompt("Informe a quantidade de parcelas:"));

    if (isNaN(total) || isNaN(parcelas) || total <= 0 || parcelas <= 0) {
        alert("Quantidade de parcelas ou valor inválido!");
        return;
    }

    const valorParcela = calcularParcela(total, parcelas);

    alert(
        `=== CALCULADORA DE PARCELAS ===\n` +
        `Valor total da compra: R$ ${total.toFixed(2)}\n` +
        `Quantidade de parcelas: ${parcelas}\n` +
        `Valor de cada parcela: R$ ${valorParcela.toFixed(2)}`
    );
}

// ==============================
// 3. SIMULADOR DE INVESTIMENTOS
// ==============================
function simularInvestimento(inicial, aporteMensal, taxaMensal, meses) {
    let saldo = inicial;
    const taxa = taxaMensal / 100;

    for (let i = 0; i < meses; i++) {
        saldo = saldo * (1 + taxa);
        saldo = saldo + aporteMensal;
    }

    const totalInvestido = inicial + (aporteMensal * meses);
    const rendimento = saldo - totalInvestido;

    return {
        saldoFinal: saldo,
        totalInvestido: totalInvestido,
        rendimento: rendimento
    };
}

function ferramentaInvestimentos() {
    const inicial = Number(prompt("Valor inicial do investimento:"));
    const aporte = Number(prompt("Aporte mensal:"));
    const taxa = Number(prompt("Taxa de rendimento mensal (%):"));
    const meses = Number(prompt("Período em meses:"));

    if (isNaN(inicial) || isNaN(aporte) || isNaN(taxa) || isNaN(meses) || inicial < 0 || aporte < 0 || taxa < 0 || meses <= 0) {
        alert("Valores inválidos!");
        return;
    }

    const resultado = simularInvestimento(inicial, aporte, taxa, meses);

    alert(
        `=== SIMULADOR DE INVESTIMENTOS ===\n` +
        `Saldo final: R$ ${resultado.saldoFinal.toFixed(2)}\n` +
        `Total investido: R$ ${resultado.totalInvestido.toFixed(2)}\n` +
        `Rendimento obtido: R$ ${resultado.rendimento.toFixed(2)}`
    );
}

// ==============================
// 4. DIVISOR DE DESPESAS — ETAPA 2 (ARRAYS E OBJETOS)
// ==============================
function ferramentaDespesas() {
    // Array para armazenar as despesas (cada uma é um objeto)
    const listaDespesas = [];
    let continuar;

    do {
        const descricao = prompt("Informe a descrição da despesa:");
        const valor = Number(prompt("Informe o valor da despesa:"));

        // Validação
        if (!isNaN(valor) && valor > 0 && descricao !== null && descricao.trim() !== "") {
            // Criando o objeto despesa
            const despesa = {
                descricao: descricao,
                valor: valor
            };

            // Adicionando o objeto dentro do array
            listaDespesas.push(despesa);
        } else {
            alert("Despesa inválida! Não foi adicionada.");
        }

        continuar = prompt("Deseja cadastrar uma nova despesa? (sim / não)");

    } while (continuar !== null && continuar.toLowerCase() === "sim");

    // Calculando o total percorrendo o array
    let totalDespesas = 0;
    for (let i = 0; i < listaDespesas.length; i++) {
        totalDespesas = totalDespesas + listaDespesas[i].valor;
    }

    const quantidadePessoas = Number(prompt("Informe a quantidade de pessoas:"));

    if (isNaN(quantidadePessoas) || quantidadePessoas <= 0) {
        alert("Quantidade de pessoas inválida!");
        return;
    }

    const valorPorPessoa = totalDespesas / quantidadePessoas;

    // Montando o detalhamento das despesas
    let detalhamento = "";
    for (let i = 0; i < listaDespesas.length; i++) {
        detalhamento += `- ${listaDespesas[i].descricao}: R$ ${listaDespesas[i].valor.toFixed(2)}\n`;
    }

    alert(
        `=== DIVISOR DE DESPESAS ===\n` +
        `📋 DESPESAS CADASTRADAS:\n` +
        detalhamento +
        `\n💰 Total das despesas: R$ ${totalDespesas.toFixed(2)}\n` +
        `👥 Quantidade de pessoas: ${quantidadePessoas}\n` +
        `💸 Valor que cada pessoa deve pagar: R$ ${valorPorPessoa.toFixed(2)}`
    );
}

// ==============================
// MENU PRINCIPAL
// ==============================
function iniciarSistema() {
    let opcao;

    do {
        opcao = Number(
            prompt(
                `=== CENTRAL DE UTILIDADES ===\n` +
                `Escolha uma ferramenta:\n` +
                `1 - Calculadora de Descontos\n` +
                `2 - Calculadora de Parcelas\n` +
                `3 - Simulador de Investimentos\n` +
                `4 - Divisor de Despesas\n` +
                `0 - Sair`
            )
        );

        switch (opcao) {
            case 1:
                ferramentaDescontos();
                break;
            case 2:
                ferramentaParcelas();
                break;
            case 3:
                ferramentaInvestimentos();
                break;
            case 4:
                ferramentaDespesas();
                break;
            case 0:
                alert("Sistema encerrado!");
                break;
            default:
                alert("Opção inválida! Tente novamente.");
        }

    } while (opcao !== 0);
}

// Chamada para iniciar o sistema ao carregar a página
iniciarSistema();
