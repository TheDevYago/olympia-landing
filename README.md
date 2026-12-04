# Agência Olympia - código completo

Esta pasta contém a landing page completa da versão aprovada: todas as seções, SVGs, animações, serviços expansíveis, etapas navegáveis, depoimentos, menu móvel e briefing para contato pelo Instagram.

## Usar no projeto que você já começou

1. Extraia o ZIP.
2. Copie os arquivos de dentro da pasta `olympia` para sua pasta atual do projeto, substituindo `index.html`, `styles.css`, `app.js` e os assets correspondentes.
3. Mantenha a pasta `.git` do seu projeto. O pacote não inclui outro histórico Git.
4. Abra a pasta do projeto no VS Code.

## Rodar no computador

Com o Node.js instalado, execute no terminal dessa pasta:

```bash
node servidor.cjs
```

Abra http://127.0.0.1:3000 no navegador. Para encerrar, pressione Ctrl+C.

No Windows, você também pode clicar duas vezes em `iniciar.bat` e abrir o endereço mostrado.

O projeto usa HTML, CSS e JavaScript puro. O servidor local usa apenas módulos nativos do Node.js; não há dependências para instalar nem etapa de compilação. Use o endereço local para carregar os recursos SVG corretamente.

## Registrar a versão final no seu Git local

Depois de abrir e conferir a página:

```bash
git status
git diff
git add .
git commit -m "feat: conclui landing page da Olympia"
```

Seu histórico anterior permanece na pasta `.git`. O envio ao GitHub pode ser feito depois, quando você decidir.

## Arquivos

- `index.html`: estrutura completa e SVGs.
- `styles.css`: identidade visual, animações e layouts responsivos.
- `responsive.css`: ajustes de composição para monitores e notebooks, considerando largura e altura útil.
- `app.js`: menu, serviços, etapas, depoimentos, parallax, diálogo e cópia do briefing.
- `assets/`: imagens da apresentação, Pégaso, fontes Montserrat e licença da fonte.
- `servidor.cjs`: servidor estático para desenvolvimento local.
- `iniciar.bat`: atalho de inicialização no Windows.

## Contato e personalização

Os links de contato apontam para https://www.instagram.com/ag.olympia/.

O briefing prepara uma mensagem para o visitante copiar e enviar pelo Instagram. Os campos não são enviados automaticamente nem armazenados.

As cores principais ficam no início do CSS, no bloco `:root`. O conteúdo de cada etapa e os depoimentos ficam nas listas `steps` e `quotes` em `app.js`. As imagens e fontes estão incluídas no pacote; a aparência não depende do Google Fonts.

## Composição em monitores e notebooks

A atualização considera o monitor de 1920×1080, o notebook de 1366×768 e janelas com larguras de 1280, 1440, 1512 e 1728 pixels CSS. A altura útil do navegador pode ser menor que a resolução do monitor por causa das barras do navegador e do sistema. Em telas Retina, a escala do sistema também muda a largura útil; o layout acompanha a janela.

O banner usa largura e altura da janela para ajustar título, escultura e espaçamentos. Abaixo de 1024 pixels, os layouts de tablet e celular continuam definidos em `styles.css`.

O CSS adicional é carregado depois de `styles.css`; mantenha essa ordem. Para conferir diferentes áreas úteis no seu navegador, abra `http://127.0.0.1:3000/verificar-layout.html`.

A validação desta atualização inclui sintaxe JavaScript, integridade dos arquivos e respostas HTTP dos recursos. A conferência visual em navegadores reais, incluindo Safari no MacBook, deve ser feita com o servidor local e a página de verificação.
