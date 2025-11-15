// --- 1. Seletores Globais (Correto) ---
const dropDown = document.getElementById("currency")
const valueToConvert = document.getElementById("amount")
const convertButton = document.getElementById("btn-convert")
const footer = document.querySelector("footer")
const footerDescription = document.getElementById("description")
const footerResult = document.getElementById("result")

// --- 2. Definição das Funções (Fora do clique) ---

// Esta função agora SÓ Pega os dados e CHAMA a função de popular
async function getCurrency() {
    const url = 'https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,GBP-BRL?token=894ffd63f510595945786c64b4ed978d3d6cea89d8aa53411e06392edef0605b'
    try {
        const resp = await fetch(url)
        if (!resp.ok) {
            throw new Error(`Erro na requisição, ${resp.statusText}`)
        }
        const data = await resp.json()
        
        // Chama a função que PÕE OS DADOS NO DROPDOWN
        loadCurrency(data) 
        
    } catch (error) {
        console.log("Erro nos dados da requisição", error)
    }
}

// Esta função POPULA O DROPDOWN
function loadCurrency(currency) {
    const listaMoedas = Object.values(currency)

    listaMoedas.forEach(moeda => {
        const options = document.createElement('option')
        const currencyName = moeda.name.split("/")[0]

       // Cria as opções do menu
        options.value = moeda.bid // Guardamos o PREÇO no value
        options.textContent = `${currencyName} (${moeda.code})`
        options.dataset.code = moeda.code// Vamos guardar o "code" (ex: "USD") também

        dropDown.appendChild(options)
        
    })
}


// --- 3. Lógica de Clique
convertButton.onclick = (event) => {
    event.preventDefault()

    // 1. Pega o valor do input
    const selectedOption = dropDown.options[dropDown.selectedIndex];
    const amount = parseInt(valueToConvert.value) // Ex: 100
    const currencyCode = selectedOption.dataset.code;    // O código (ex: "USD")
   
    
    // 2. Pega o preço da moeda que o usuário SELECIONOU
    // O 'dropDown.value' agora é o 'moeda.bid' que guardamos
    const currencyPrice = parseFloat(dropDown.value) // Ex: 5.2956
    
    // 3. Verifica se os valores são números válidos
    // (Esta é a correção para o NaN!)
    if (isNaN(amount) || isNaN(currencyPrice)) {
        console.log("Por favor, insira um valor e escolha uma moeda.")
        return; // Para a execução se o input estiver vazio
    }

    // 4. Calcula
    const currencyConvertion = currencyPrice * amount
    
    // 5. Mostra o resultado (Exemplo)
    valueToConvert.value = ""
    footer.style.display = "block"
    footerDescription.textContent = `1 ${currencyCode} = ${currencyPrice}`
    footerResult.textContent = `${currencyConvertion.toFixed(2)}`

    
    //debug
    
    console.log(`Preço: ${currencyPrice}`);
    console.log(`Valor: ${amount}`);
    console.log(`Resultado: ${currencyConvertion.toFixed(2)}`);
}

// --- 4. Chamada Inicial ---
// Chama a função para popular o dropdown ASSIM QUE A PÁGINA CARREGA
getCurrency()