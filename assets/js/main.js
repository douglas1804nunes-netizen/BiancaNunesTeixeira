// ============================================================
// CONFIGURAÇÃO — preencha com os dados reais da Bianca
// ============================================================
const CONFIG = {
  // Número do WhatsApp com DDI + DDD, só dígitos. Ex.: '5511999999999'
  whatsapp: '5567992270957',
  instagram: '', // Ex.: 'https://instagram.com/usuario'
  facebook: '',  // Ex.: 'https://facebook.com/pagina'
};

// Botões com data-wa abrem o WhatsApp com a mensagem já escrita.
document.querySelectorAll('[data-wa]').forEach((el) => {
  if (!CONFIG.whatsapp) return; // sem número: mantém o link interno (#contato)
  const text = encodeURIComponent(el.dataset.wa);
  el.href = `https://wa.me/${CONFIG.whatsapp}?text=${text}`;
  el.target = '_blank';
  el.rel = 'noopener';
});

[['link-instagram', CONFIG.instagram], ['link-facebook', CONFIG.facebook]].forEach(([id, url]) => {
  const el = document.getElementById(id);
  if (url) el.href = url;
  else el.hidden = true;
});
if (!CONFIG.instagram && !CONFIG.facebook) {
  document.querySelector('.footer__follow').hidden = true;
}
