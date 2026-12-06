# Exercício Gulp

Projeto com tarefas automatizadas usando Gulp.

## Tarefas configuradas

- Compilação de SASS (`src/scss`) para CSS (`dist/css`), com saída comprimida.
- Compressão das imagens do material de apoio (`src/images`) para `dist/images`.
- Minificação de JavaScript (`src/js`) para `dist/js`.
- Tarefa `build` executa as três tarefas em paralelo.

## Como executar

É necessário ter Node.js e npm instalados.

```bash
npm install
npm run build
```

Para executar uma tarefa individual:

```bash
npm run sass
npm run images
npm run scripts
```

## Estrutura

```text
exercicio_gulp/
├── src/
│   ├── images/       # Imagens originais do material de apoio
│   ├── js/           # JavaScript de origem
│   └── scss/         # Arquivos SASS de origem
├── dist/
│   ├── css/          # CSS compilado
│   ├── images/       # Imagens comprimidas
│   └── js/           # JavaScript minificado
├── gulpfile.js
├── index.html
├── package.json
└── README.md
```

Os arquivos da pasta `dist` são gerados ao executar `npm run build`.
