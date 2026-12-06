# Site — Bianca Teixeira | Tráfego Pago

Site estático (HTML + CSS + JS, sem dependências) recriado a partir do modelo publicado no Canva.

## Estrutura
- `index.html` — página principal: capa, serviços, para quem é, como funciona, o que está incluso, sobre mim, formulário de diagnóstico, dúvidas e rodapé
- `assets/css/style.css` — estilos (paleta café/caramelo/creme, responsivo)
- `assets/js/main.js` — **configuração do WhatsApp e redes sociais**
- `assets/img/` — fotos otimizadas em WebP

## Configuração
Edite o objeto `CONFIG` em `assets/js/main.js`:
- `whatsapp`: número com DDI + DDD, só dígitos. Cards, botões e formulário abrem o WhatsApp com mensagem pronta.
- `instagram` / `facebook`: URLs dos perfis. Ícones sem link ficam ocultos.
- `metaPixelId`: ID do Meta Pixel. Eventos: `PageView`, `Contact` (clique no WhatsApp) e `Lead` (formulário).
- `ga4Id`: ID do Google Analytics 4 (`G-...`). Eventos: `contact_whatsapp` e `generate_lead`.

Pixel e GA4 só carregam depois que o visitante aceita os cookies (LGPD). Sem IDs, nenhum rastreamento é carregado e o aviso de cookies não aparece.

## Outros arquivos
- `privacidade.html` — Política de Privacidade (LGPD)
- `sitemap.xml`, `robots.txt` — SEO
- `docs/estudo-trafego-pago.md` — estudo de tráfego pago, o que foi implantado e pendências

## Publicar
Qualquer hospedagem estática serve (GitHub Pages, Netlify, Vercel): basta publicar a pasta raiz.
