// ATENÇÃO: Chave de API exposta. Use SOMENTE para trabalho escolar/demonstração.
const API_KEY = "AIzaSyBJSW6zP_fywckrm29crB5t0p-SuERctBQ"; 
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

// Funções Auxiliares de Formatação e Mensagem
// ------------------------------------------

// Função para formatar a resposta (destaca blocos de código)
function formatarResposta(text) {
    let formattedText = text.replace(/```([\s\S]*?)```/g, function(match, codeBlock) {
        // Envolve o bloco de código em uma tag <pre> para melhor visualização
        return `<pre class="code-block">${codeBlock.trim()}</pre>`;
    });
    
    // Tenta converter quebras de linha simples em <br> para melhor leitura
    formattedText = formattedText.replace(/\n/g, '<br>');

    return formattedText;
}

// Função para adicionar balões de mensagem no contêiner
function adicionarMensagem(sender, text) {
    // CORRIGIDO: Usando 'messagesContainer' conforme o HTML
    const outputDiv = document.getElementById('messagesContainer'); 
    
    if (!outputDiv) {
        console.error("Contêiner de mensagens (messagesContainer) não encontrado.");
        return;
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message-group');
    messageDiv.classList.add(`${sender}`); // Adiciona a classe 'user' ou 'ai'
    
    const contentDiv = document.createElement('div');
    contentDiv.classList.add('message-content');
    contentDiv.innerHTML = text; 
    
    messageDiv.appendChild(contentDiv);
    outputDiv.appendChild(messageDiv);
    
    // Rola para a última mensagem
    outputDiv.scrollTop = outputDiv.scrollHeight; 
    
    return contentDiv; // Retorna o div do conteúdo para que possa ser atualizado (ex: 'Digitando...')
}


// Função Principal de Envio
// --------------------------

async function enviarPrompt() {
    // CORRIGIDO: Usando 'messageInput' conforme o HTML
    const promptInput = document.getElementById('messageInput');
    const prompt = promptInput.value.trim();

    if (!prompt) return;

    // 1. Exibe a mensagem do usuário
    adicionarMensagem('user', `<div class="message-content">${prompt}</div>`);
    promptInput.value = ''; // Limpa o input

    // 2. Exibe o status "Digitando..." e armazena a referência para atualizar
    const aiMessageElement = adicionarMensagem('ai', 'Digitando...'); 

    try {
        const response = await fetch(GEMINI_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: prompt }]
                }]
            })
        });

        const data = await response.json();

        // Extrai a resposta da IA
        let aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "Desculpe, não consegui gerar uma resposta.";
        
        // 3. Atualiza a mensagem
        aiMessageElement.innerHTML = formatarResposta(aiText);

    } catch (error) {
        console.error("Erro na API:", error);
        aiMessageElement.innerHTML = 'Erro: Falha na comunicação com a IA.';
    }
}


// Listener para a tecla ENTER (Correção do Problema de Envio)
// -------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    // CORRIGIDO: Usando 'messageInput' conforme o HTML
    const promptInput = document.getElementById('messageInput');

    if (promptInput) {
        promptInput.addEventListener('keydown', function(event) {
            // Verifica se a tecla pressionada é 'Enter' (código 13)
            if (event.key === 'Enter' && !event.shiftKey) {
                
                // Impede o comportamento padrão do Enter (quebrar linha)
                event.preventDefault(); 
                
                // Chama a função de envio
                enviarPrompt();
            }
        });
    } else {
         console.error("Elemento 'messageInput' não encontrado para adicionar o listener de Enter.");
    }
});