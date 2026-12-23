import { contato, linkWhatsapp } from './config/contato.js'
import { projetos } from './dados/projetos.js'

const base = import.meta.env.BASE_URL

function criar(tag, atributos = {}, filhos = []) {
  const el = document.createElement(tag)
  for (const [nome, valor] of Object.entries(atributos)) {
    if (nome === 'texto') el.textContent = valor
    else el.setAttribute(nome, valor)
  }
  el.append(...filhos)
  return el
}

function linkExterno(href, texto, extra = {}) {
  return criar('a', { href, target: '_blank', rel: 'noopener', texto, ...extra })
}

function renderizarProjetos() {
  const lista = document.querySelector('[data-projetos]')
  lista.replaceChildren(
    ...projetos.map((p) =>
      criar('article', { class: 'projeto' }, [
        criar('img', { src: base + p.imagem, alt: p.alt, width: '1200', height: '630', loading: 'lazy' }),
        criar('div', { class: 'projeto__corpo' }, [
          criar('p', { class: 'selo', texto: p.tipo }),
          criar('h3', { texto: p.nome }),
          criar('p', { texto: p.descricao }),
          criar('ul', { class: 'etiquetas' }, p.destaques.map((d) => criar('li', { texto: d }))),
          linkExterno(p.url, 'Visitar o site', { class: 'botao', 'aria-label': `Visitar o site da ${p.nome} (abre em nova aba)` }),
        ]),
      ]),
    ),
  )
}

function renderizarContatos() {
  const itens = [
    contato.whatsapp && { rotulo: 'WhatsApp', texto: contato.whatsappExibicao, href: linkWhatsapp(), destaque: true },
    contato.email && { rotulo: 'E-mail', texto: contato.email, href: `mailto:${contato.email}` },
    contato.linkedin && { rotulo: 'LinkedIn', texto: 'Miguel Tobias', href: contato.linkedin },
    contato.instagram && { rotulo: 'Instagram', texto: '@kk.tob', href: contato.instagram },
    contato.github && { rotulo: 'GitHub', texto: 'SrTob', href: contato.github },
  ].filter(Boolean)

  document.querySelector('[data-contatos]').replaceChildren(
    ...itens.map((i) => {
      const link = i.href.startsWith('mailto:')
        ? criar('a', { href: i.href })
        : linkExterno(i.href, '', { 'aria-label': `${i.rotulo}: ${i.texto} (abre em nova aba)` })
      link.className = i.destaque ? 'contato__item contato__item--destaque' : 'contato__item'
      link.append(criar('span', { class: 'contato__rotulo', texto: i.rotulo }), criar('span', { texto: i.texto }))
      return criar('li', {}, [link])
    }),
  )
}

renderizarProjetos()
renderizarContatos()

for (const botao of document.querySelectorAll('[data-whatsapp]')) {
  botao.href = linkWhatsapp()
  botao.target = '_blank'
  botao.rel = 'noopener'
}
document.querySelector('[data-ano]').textContent = new Date().getFullYear()
