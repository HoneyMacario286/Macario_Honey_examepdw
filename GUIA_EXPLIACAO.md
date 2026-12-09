# Guia simples para estudar e explicar o Bella Beleza

## 1. Estrutura HTML
Todas as páginas têm `DOCTYPE`, `html lang="pt"`, `head`, `meta charset`, `meta viewport`, `title`, ligação ao CSS e `body`.
- `header`: cabeçalho.
- `nav`: menu.
- `main`: conteúdo principal.
- `section`: separa assuntos.
- `footer`: rodapé.
- `img`: imagem; `src` indica o caminho e `alt` descreve a imagem.
- `table`, `thead`, `tbody`, `tr`, `th`, `td`: organizam os serviços numa tabela.
- `form`, `label`, `input`, `select`, `option`, `textarea`, `button`: criam o formulário.

## 2. CSS que aparece no projecto
- `color`: cor do texto.
- `background-color`: cor de fundo.
- `margin`: espaço fora da caixa.
- `padding`: espaço dentro da caixa.
- `border`: contorno.
- `border-radius`: arredonda os cantos.
- `box-shadow`: cria sombra.
- `width` e `height`: largura e altura.
- `.classe`: selecciona elementos com uma classe.
- `#id`: selecciona o elemento com aquele ID.
- `:hover`: aplica estilo quando o rato passa por cima.
- `display: flex`: organiza elementos em linha ou coluna.
- `display: grid`: organiza elementos em grelha.
- `@media`: adapta o site a ecrãs pequenos.
- `box-sizing: border-box`: inclui padding e border na largura/altura definida.

## 3. JavaScript em passos
1. `document.getElementById("nome")` encontra um elemento pelo ID.
2. `.value` lê o que foi escrito ou escolhido.
3. `if` e `else` tomam decisões.
4. `.textContent` mostra uma mensagem.
5. `addEventListener` espera uma acção do utilizador.
6. `change` acontece quando uma opção muda.
7. `click` acontece quando se clica num botão.
8. `submit` acontece quando o formulário é enviado.
9. `preventDefault()` impede o envio normal do formulário; neste projecto é chamado apenas quando há erro.
10. `localStorage` guarda pedidos no navegador. `JSON.stringify` transforma a lista em texto e `JSON.parse` recupera a lista.

## 4. Como testar
1. Abra `servicos.html`, escolha um serviço, data e hora e clique em “Verificar vaga”.
2. Abra `contacto.html` e envie um pedido com nome, email, telefone de 9 dígitos, serviço, local, data e hora.
3. Se escolher atendimento ao domicílio, indique o endereço.
4. Abra `admin.html`, use a palavra-passe `1234` e consulte os pedidos.
5. Confirme ou cancele uma marcação e volte a verificar a disponibilidade.

## 5. Atenção para a apresentação
- Os contactos e preços são exemplos; substitua pelos dados reais.
- O administrador vê apenas os pedidos guardados no mesmo navegador.
- A palavra-passe `1234` é apenas uma demonstração.
- Explique que, para vários clientes e computadores partilharem marcações, seria necessário um servidor e uma base de dados.
