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

Cada push na `main` publica no GitHub Pages pelo workflow `.github/workflows/publicar.yml`.
