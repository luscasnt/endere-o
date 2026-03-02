const form = document.getElementById('cepForm');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const uf = document.getElementById('uf').value.trim().toUpperCase();
    const cidade = document.getElementById('cidade').value.trim();
    const rua = document.getElementById('rua').value.trim();

    // Validação de tamanho mínimo exigido pela API
    if (uf.length !== 2 || cidade.length < 3 || rua.length < 3) {
        alert("A cidade e a rua devem ter pelo menos 3 caracteres.");
        return;
    }

    // Criando a URL e tratando espaços/acentos
    const url = `https://viacep.com.br/ws/${uf}/${encodeURIComponent(cidade)}/${encodeURIComponent(rua)}/json/`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`Erro na requisição: ${response.status}`);
        }

        const data = await response.json();
        exibirResultados(data);

    } catch (erro) {
        console.error("DETALHES DO ERRO:", erro);
        alert("Erro técnico: " + erro.message);
    }
});

function exibirResultados(dados) {
    const lista = document.getElementById('listaCeps');
    const resultadoDiv = document.getElementById('resultado');
    lista.innerHTML = '';

    if (Array.isArray(dados) && dados.length > 0) {
        resultadoDiv.classList.remove('hidden');
        dados.forEach(item => {
            const li = document.createElement('li');
            li.innerHTML = `<strong>CEP: ${item.cep}</strong> - ${item.logradouro} (${item.bairro})`;
            lista.appendChild(li);
        });
    } else {
        alert("Nenhum CEP encontrado para este endereço específico.");
        resultadoDiv.classList.add('hidden');
    }
}