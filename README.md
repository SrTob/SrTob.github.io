# Miguel Tobias · Criação de sites

Site pessoal e portfólio de Miguel Tobias (SrTob), publicado em https://srtob.github.io/.

## Rodar localmente

```bash
npm install
npm run dev     # servidor local
npm run build   # gera dist/
```

## Onde mexer

- `src/config/contato.js` — WhatsApp, e-mail e redes (campo vazio não aparece no site).
- `src/dados/projetos.js` — trabalhos do portfólio.
- `src/estilos/base.css` — cores e espaçamentos (variáveis no topo).

## Publicação

Hoje o GitHub Pages serve o branch `gh-pages`, que guarda o conteúdo de `dist/`. O workflow `.github/workflows/publicar.yml` (publicação automática a cada push na `main`) está bloqueado enquanto o Actions da conta não for liberado pelo GitHub.

Para publicar manualmente: `npm run build`, criar `dist/.nojekyll` e enviar o conteúdo de `dist/` para o branch `gh-pages`.

Quando o Actions voltar a funcionar: em Settings › Pages, trocar a origem para "GitHub Actions".
