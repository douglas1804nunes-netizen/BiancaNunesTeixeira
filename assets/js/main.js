// ============================================================
// CONFIGURAÇÃO — dados da Bianca
// ============================================================
const CONFIG = {
  // Número do WhatsApp com DDI + DDD, só dígitos.
  whatsapp: '5567992270957',
  instagram: '', // Ex.: 'https://instagram.com/usuario'
  facebook: '',  // Ex.: 'https://facebook.com/pagina'

  // Rastreamento (opcional). Só carrega depois que o visitante aceitar os cookies.
  metaPixelId: '', // Ex.: '123456789012345' (Gerenciador de Eventos da Meta)
  ga4Id: '',       // Ex.: 'G-XXXXXXXXXX' (Google Analytics 4)
};

// ============================================================
// ORIGEM DA VISITA (UTM) — guarda de qual anúncio a pessoa veio
// ============================================================
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
const params = new URLSearchParams(location.search);
if (UTM_KEYS.some((k) => params.get(k))) {
  const utm = {};
  UTM_KEYS.forEach((k) => { if (params.get(k)) utm[k] = params.get(k).slice(0, 100); });
  try { sessionStorage.setItem('utm', JSON.stringify(utm)); } catch (e) { /* modo privado */ }
}
function getUtm() {
  try { return JSON.parse(sessionStorage.getItem('utm')) || {}; } catch (e) { return {}; }
}
function originLine() {
  const u = getUtm();
  return [u.utm_source, u.utm_campaign, u.utm_content].filter(Boolean).join(' / ');
}

// ============================================================
// WHATSAPP
// ============================================================
function waUrl(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}

document.querySelectorAll('[data-wa]').forEach((el) => {
  if (!CONFIG.whatsapp) return; // sem número: mantém o link interno
  el.href = waUrl(el.dataset.wa);
  el.target = '_blank';
  el.rel = 'noopener';
  el.addEventListener('click', () => {
    track('Contact', 'contact_whatsapp', { local: el.className.split(' ')[0] || 'link' });
  });
});

// ============================================================
// REDES SOCIAIS
// ============================================================
[['link-instagram', CONFIG.instagram], ['link-facebook', CONFIG.facebook]].forEach(([id, url]) => {
  const el = document.getElementById(id);
  if (url) el.href = url;
  else el.hidden = true;
});
if (!CONFIG.instagram && !CONFIG.facebook) {
  document.querySelector('.footer__follow').hidden = true;
}

// ============================================================
// FORMULÁRIO DE DIAGNÓSTICO → WhatsApp (nada é salvo no site)
// ============================================================
const form = document.getElementById('form-diagnostico');
if (form) {
  const errorEl = form.querySelector('.form__error');
  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    form.querySelectorAll('[aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
    const invalid = [...form.elements].filter((f) => f.required && !f.value.trim());
    if (invalid.length) {
      invalid.forEach((f) => f.setAttribute('aria-invalid', 'true'));
      errorEl.hidden = false;
      invalid[0].focus();
      return;
    }
    errorEl.hidden = true;
    const d = Object.fromEntries(new FormData(form).entries());
    const lines = [
      'Olá, Bianca! Fiquei curioso(a) e quero um diagnóstico para o meu negócio.',
      '',
      `*Nome:* ${d.nome.trim()}`,
      `*Negócio:* ${d.negocio.trim()}`,
      `*Segmento:* ${d.segmento.trim()}`,
      `*Cidade:* ${d.cidade.trim()}`,
      `*Objetivo:* ${d.objetivo}`,
      `*Investimento mensal:* ${d.investimento}`,
      `*Experiência com anúncios:* ${d.experiencia}`,
    ];
    if (d.instagram.trim()) lines.push(`*Instagram:* ${d.instagram.trim()}`);
    const origin = originLine();
    if (origin) lines.push('', `_Origem: ${origin}_`);

    // Não envia dados pessoais para Meta/Google: só objetivo e faixa de investimento.
    track('Lead', 'generate_lead', { objetivo: d.objetivo, investimento: d.investimento });
    const url = waUrl(lines.join('\n'));
    const win = window.open(url, '_blank', 'noopener');
    if (!win) location.href = url; // pop-up bloqueado: abre na mesma aba
  });
}

// ============================================================
// CONSENTIMENTO (LGPD) + RASTREAMENTO
// ============================================================
const hasTracking = Boolean(CONFIG.metaPixelId || CONFIG.ga4Id);
const consentEl = document.getElementById('consent');
let trackingLoaded = false;

function getConsent() {
  try { return localStorage.getItem('consent'); } catch (e) { return null; }
}
function setConsent(value) {
  try { localStorage.setItem('consent', value); } catch (e) { /* ignora */ }
}

function loadTracking() {
  if (trackingLoaded) return;
  trackingLoaded = true;

  if (CONFIG.metaPixelId) {
    /* Código base oficial do Meta Pixel */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', CONFIG.metaPixelId);
    window.fbq('track', 'PageView');
  }

  if (CONFIG.ga4Id) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(CONFIG.ga4Id)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', CONFIG.ga4Id);
  }
}

// Evento de conversão: Meta (evento padrão) + GA4 (evento recomendado)
function track(metaEvent, gaEvent, data = {}) {
  if (!trackingLoaded) return;
  if (window.fbq) window.fbq('track', metaEvent, data);
  if (window.gtag) window.gtag('event', gaEvent, data);
}

if (hasTracking) {
  const consent = getConsent();
  if (consent === 'granted') loadTracking();
  else if (consent === null) consentEl.hidden = false;

  consentEl.querySelectorAll('[data-consent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.consent;
      setConsent(value);
      consentEl.hidden = true;
      if (value === 'granted') loadTracking();
      else if (trackingLoaded) location.reload(); // revogou: recarrega sem os scripts
    });
  });
}

document.querySelectorAll('[data-open-consent]').forEach((btn) => {
  if (!hasTracking) { btn.hidden = true; return; }
  btn.addEventListener('click', () => { consentEl.hidden = false; });
});
