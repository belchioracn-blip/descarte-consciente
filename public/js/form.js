const form = document.getElementById('form-sugestao');
const mensagem = document.getElementById('mensagem-form');

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dados = {
        nome: form.elements.nome.value,
        local: form.elements.local.value,
        endereco: form.elements.endereco.value,
        tipos: form.elements.tipos.value
    };

    try {
        const resposta = await fetch('/api/sugestoes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dados)
        });
        const resultado = await resposta.json();

        if (resposta.ok) {
            mensagem.textContent = 'Obrigado! Sua sugestão foi enviada.';
            form.reset();
        } else {
            mensagem.textContent = resultado.erro;
        }
    } catch (erro) {
        mensagem.textContent = 'Erro de conexão. Tente novamente.';
    }
});