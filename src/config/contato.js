// Meios de contato exibidos no site. Campo vazio = item não aparece.
export const contato = {
  whatsapp: '5531980540363',
  whatsappExibicao: '(31) 98054-0363',
  mensagemWhatsapp: 'Olá, Miguel! Vi seu site e quero conversar sobre um site para o meu negócio.',
  email: '', // e-mail comercial ainda será criado
  github: 'https://github.com/SrTob',
  linkedin: 'https://www.linkedin.com/in/miguel-tobias-482a06401/',
  instagram: 'https://www.instagram.com/kk.tob/',
}

export function linkWhatsapp(mensagem = contato.mensagemWhatsapp) {
  return `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(mensagem)}`
}
