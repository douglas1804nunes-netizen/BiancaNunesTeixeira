# Site — Bianca Teixeira | Tráfego Pago

Site estático (HTML + CSS + JS, sem dependências) recriado a partir do modelo publicado no Canva.

## Estrutura
- `index.html` — página única: capa, serviços, Sobre mim, Dúvidas e rodapé
- `assets/css/style.css` — estilos (paleta café/caramelo/creme, responsivo)
- `assets/js/main.js` — **configuração do WhatsApp e redes sociais**
- `assets/img/` — fotos otimizadas em WebP

## Configurar antes de publicar
Edite o objeto `CONFIG` em `assets/js/main.js`:
- `whatsapp`: número com DDI + DDD, só dígitos (ex.: `5511999999999`). Os cards e botões abrem o WhatsApp com mensagem pronta.
- `instagram` / `facebook`: URLs dos perfis. Ícones sem link ficam ocultos.

## Publicar
Qualquer hospedagem estática serve (GitHub Pages, Netlify, Vercel): basta publicar a pasta raiz.
