# Bella Beleza — Projecto de Programação e Design Web

**Estudante:** preencher com o nome completo  
**Curso:** Licenciatura em Informática — 2.º ano  
**Disciplina:** Programação e Design Web

## Descrição
Site de um salão de beleza, desenvolvido com HTML, CSS e JavaScript. Permite consultar serviços, profissionais, preços e solicitar marcações no salão ou ao domicílio.

## Como abrir
Abrir o ficheiro `index.html` num navegador. Recomenda-se utilizar o Live Server no Visual Studio Code.

## Páginas
- `index.html`: página inicial e apresentação do salão.
- `sobre.html`: história, missão, valores e equipa.
- `servicos.html`: tabela de serviços, preços, profissionais e consulta de disponibilidade.
- `contacto.html`: contactos e formulário de marcação.
- `admin.html`: área demonstrativa para consultar, confirmar e cancelar pedidos.

## Organização
- `css/estilo.css`: estilos visuais.
- `js/script.js`: validação, eventos, disponibilidade e administração.
- `img/`: imagens usadas no site.

## Tags e propriedades demonstradas
HTML: `header`, `nav`, `main`, `section`, `footer`, `h1`, `h2`, `p`, `a`, `img`, `ul`, `li`, `table`, `thead`, `tbody`, `tr`, `th`, `td`, `form`, `label`, `input`, `select`, `option`, `textarea`, `button`.
Atributos: `lang`, `charset`, `name`, `content`, `href`, `src`, `alt`, `id`, `class`, `type`, `for`, `required`, `placeholder`.
CSS: seletores de tag, classe e ID; `:hover`, `:focus`, `margin`, `padding`, `border`, `border-radius`, `box-sizing`, `box-shadow`, `width`, `height`, Flexbox, Grid e `@media`.
JavaScript: eventos `change`, `click` e `submit`; `getElementById`, `value`, `if/else`, `for`, `textContent`, `style`, `preventDefault`, `trim`, `Number`, `localStorage`, `JSON.parse` e `JSON.stringify`.

## Funcionalidade e limitações
A disponibilidade é verificada por profissional, data e hora, considerando os pedidos guardados neste navegador. As marcações usam `localStorage`, por isso não são partilhadas entre dispositivos. A palavra-passe de demonstração da área administrativa é `1234`; não é segurança adequada para um sistema real.

Os nomes, preços e contactos são ilustrativos e devem ser actualizados antes da apresentação.
