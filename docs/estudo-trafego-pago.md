# Estudo de Tráfego Pago — aplicado ao site da Bianca Teixeira

Este documento reúne o que um site de gestora de tráfego precisa ter para **converter visitantes em contatos** e para **medir corretamente** os anúncios. Ele também explica o que foi implantado no site e o que ainda depende de dados da Bianca.

> Observação: este estudo se baseia em boas práticas consolidadas do mercado e na documentação pública da Meta e do Google. Não traz números de mercado inventados. Métricas de referência variam muito por segmento, região e oferta, então devem ser comparadas com o histórico das próprias campanhas.

---

## 1. O que é tráfego pago, na prática

Tráfego pago é atrair pessoas para um destino (WhatsApp, perfil, site ou formulário) **pagando pela distribuição** de anúncios em plataformas como Meta (Facebook e Instagram) e Google.

Para o público da Bianca, pequenas e médias empresas locais, o caminho mais comum é:

```
Anúncio (Facebook/Instagram) → Clique → Conversa no WhatsApp → Atendimento → Venda
```

O site da Bianca tem **dois papéis**:

1. **Vender o serviço dela**: quem chega por indicação, Instagram ou anúncio precisa entender rápido o que ela faz, confiar e chamar no WhatsApp.
2. **Ser vitrine do método**: um site bem medido (Pixel, eventos, UTM) é a prova prática de que ela sabe fazer o que vende.

---

## 2. O funil de um gestor de tráfego

| Etapa | Objetivo do cliente em potencial | O que o site precisa oferecer |
|---|---|---|
| **Descoberta** | "Quem é essa pessoa?" | Capa clara com nome, especialidade e foto profissional |
| **Interesse** | "Ela atende o meu tipo de negócio?" | Seção *Para quem é* com segmentos atendidos |
| **Consideração** | "Como funciona? O que está incluso?" | *Como funciona* (etapas) e *O que está incluso* |
| **Confiança** | "Posso confiar?" | *Sobre mim*, números (+50 empresas), depoimentos e cases |
| **Objeções** | "Preciso de muitos seguidores? Quanto custa?" | *Dúvidas* (FAQ) honesto |
| **Ação** | "Quero falar com ela" | WhatsApp em vários pontos e formulário de diagnóstico |

Antes desta implantação, o site cobria **Descoberta**, parte de **Confiança**, **Objeções** (duas perguntas) e **Ação** apenas por links soltos de WhatsApp.

---

## 3. Boas práticas de página para anúncios (landing page)

1. **Uma ação principal.** Aqui é *falar com a Bianca no WhatsApp*. Todo botão leva para ela.
2. **Chamada para ação (CTA) acima da dobra.** O visitante deve ver um botão sem rolar a página.
3. **Mensagem pronta no WhatsApp.** Reduz o esforço do cliente e já informa qual serviço despertou o interesse.
4. **Qualificação antes da conversa.** Saber o segmento, a cidade, o objetivo e o orçamento poupa tempo da Bianca e melhora a primeira resposta.
5. **Velocidade, principalmente no celular.** A maior parte do tráfego de Facebook e Instagram vem do celular. Imagens leves (WebP) e poucos scripts.
6. **Prova social real.** Depoimentos, prints de resultados autorizados e logos de clientes. Nunca inventar.
7. **Transparência.** Não prometer resultados garantidos. Isso também evita problemas com as políticas de publicidade da Meta.
8. **Coerência entre anúncio e página.** O anúncio "Diagnóstico gratuito" deve cair numa página que fala de diagnóstico.

---

## 4. Medição: Pixel, eventos, UTM e LGPD

### 4.1 Meta Pixel
Código da Meta que registra o que acontece no site depois do clique no anúncio. Com ele a plataforma consegue:
- otimizar a entrega para pessoas com mais chance de converter;
- criar públicos de remarketing (quem visitou o site);
- criar públicos semelhantes (*lookalike*).

**Eventos configurados no site:**

| Ação no site | Evento Meta | Evento GA4 |
|---|---|---|
| Página carregada | `PageView` | `page_view` (automático) |
| Clique em qualquer botão de WhatsApp | `Contact` | `contact_whatsapp` |
| Envio do formulário de diagnóstico | `Lead` | `generate_lead` |

Os eventos **não enviam dados pessoais** (nome, telefone) para Meta e Google, apenas o objetivo e a faixa de investimento escolhidos.

### 4.2 API de Conversões (CAPI) — próximo passo
Bloqueadores de anúncios, restrições do iOS e recusa de cookies fazem o Pixel perder parte das conversões. A **API de Conversões** envia os eventos pelo servidor e complementa o Pixel. Como o site é estático (GitHub Pages, sem servidor), ela **não foi implantada**. Caminhos possíveis no futuro: integração de parceiro da Meta, Google Tag Manager Server-Side ou uma função serverless.

### 4.3 Google Analytics 4
Mostra de onde vêm os visitantes, quanto tempo ficam e quantos chegam ao WhatsApp. É útil para comparar canais: Instagram orgânico, anúncios, Google e indicação.

### 4.4 UTM: saber de qual anúncio veio cada contato
UTMs são parâmetros colocados no link do anúncio. O site lê esses parâmetros e **adiciona a origem na mensagem do WhatsApp**. Assim a Bianca sabe de qual campanha veio cada lead, mesmo sem abrir nenhum painel.

Padrão sugerido para os links dos anúncios:

```
https://douglas1804nunes-netizen.github.io/BiancaNunesTeixeira/?utm_source=instagram&utm_medium=pago&utm_campaign=diagnostico_dez26&utm_content=video_depoimento
```

| Parâmetro | Uso | Exemplos |
|---|---|---|
| `utm_source` | Plataforma | `instagram`, `facebook`, `google` |
| `utm_medium` | Tipo de tráfego | `pago`, `organico`, `bio` |
| `utm_campaign` | Nome da campanha | `diagnostico_dez26` |
| `utm_content` | Qual criativo | `video_depoimento`, `carrossel_3passos` |

Na Meta é possível preencher automaticamente com parâmetros dinâmicos no campo *Parâmetros de URL* do anúncio, por exemplo `utm_source={{site_source_name}}&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`.

Também vale usar o link com `utm_medium=bio` na bio do Instagram, para separar o orgânico do pago.

### 4.5 LGPD e consentimento
O Pixel e o Analytics usam cookies e dados de navegação, então dependem de **consentimento**. O site agora:
- só carrega Pixel e GA4 **depois** que o visitante clica em "Aceitar";
- guarda a escolha e permite mudá-la em "Preferências de cookies", no rodapé;
- tem uma **Política de Privacidade** (`privacidade.html`), que também é exigida pela Meta para alguns tipos de anúncio.

Enquanto os IDs do Pixel e do GA4 não forem preenchidos, **nenhum** script de rastreamento é carregado e o aviso de cookies nem aparece.

---

## 5. Métricas que a Bianca deve acompanhar

| Métrica | O que indica |
|---|---|
| **CPM** (custo por mil impressões) | Quanto custa alcançar o público. Sobe com concorrência e público pequeno |
| **CTR** (taxa de cliques) | Se o anúncio chama atenção e é relevante |
| **CPC** (custo por clique) | Eficiência do criativo e da segmentação |
| **Custo por conversa iniciada** | Métrica central para campanhas de WhatsApp |
| **Custo por lead** (formulário) | Custo para conseguir um contato qualificado |
| **Taxa de conversão da página** | Leads ÷ visitantes. Mede a qualidade do site |
| **Taxa de fechamento** | Clientes ÷ leads. Mede atendimento e oferta |
| **Frequência** | Quantas vezes a mesma pessoa viu o anúncio. Alta demais causa saturação |

Regra prática: avaliar a campanha pelo **custo por cliente fechado**, não só pelo custo por clique.

---

## 6. Estratégia sugerida para os anúncios da própria Bianca

1. **Campanha de mensagens (WhatsApp)** para a região atendida, com oferta de *Diagnóstico Digital*.
2. **Criativos com o rosto dela.** Vídeos curtos explicando erros comuns ("impulsionar não é tráfego pago") geram confiança.
3. **Remarketing** para quem visitou o site ou interagiu com o perfil nos últimos 30 dias (requer Pixel).
4. **Depoimentos em vídeo** de clientes como criativo, sempre com autorização.
5. **Teste A/B** de ganchos: "Seu concorrente já está anunciando" vs. "Pare de depender só de indicação".

---

## 7. O que foi implantado no site

| Item | Motivo |
|---|---|
| Botão "Quero meu diagnóstico" na capa | CTA visível sem rolar a página |
| Seção **Para quem é** | O visitante se identifica com o próprio segmento |
| Seção **Como funciona** (4 etapas) | Reduz incerteza sobre o processo |
| Seção **O que está incluso** | Mostra o valor da gestão e justifica o preço |
| **Formulário de diagnóstico** → WhatsApp | Qualifica o lead (segmento, cidade, objetivo, orçamento) sem guardar dados no site |
| Captura de **UTM** na mensagem | A Bianca sabe de qual anúncio veio cada contato |
| **FAQ** ampliado (6 perguntas) | Quebra objeções: investimento, prazo, site, garantia |
| **Meta Pixel + GA4** com eventos `Contact` e `Lead` | Pronto para otimizar e medir campanhas (falta só o ID) |
| **Aviso de cookies** e **Política de Privacidade** | LGPD e exigências da Meta |
| **SEO**: título, descrição, dados estruturados (schema.org), `sitemap.xml`, `robots.txt` | Aparecer melhor no Google |
| **Imagem de compartilhamento** (1200×630) e ícone da aba | Link bonito quando compartilhado no WhatsApp/Instagram |

---

## 8. Pendências que dependem da Bianca

| Prioridade | Item | Onde configurar |
|---|---|---|
| Alta | Links do **Instagram** e **Facebook** | `assets/js/main.js` → `instagram`, `facebook` |
| Alta | **ID do Meta Pixel** (Gerenciador de Eventos da Meta) | `assets/js/main.js` → `metaPixelId` |
| Alta | Revisar os textos de *Como funciona*, *O que está incluso* e do FAQ | `index.html`. Foram escritos com base no padrão do mercado e devem refletir o que ela realmente entrega |
| Média | **ID do Google Analytics 4** | `assets/js/main.js` → `ga4Id` |
| Média | **Depoimentos reais** de clientes (texto ou vídeo, com autorização) | Nova seção. Não incluí para não inventar conteúdo |
| Média | **Cidades atendidas** (o site diz "5 cidades") | Pode virar uma lista no site e no SEO local |
| Média | **Domínio próprio** (ex.: `biancateixeira.com.br`) | Registro.br + configuração do GitHub Pages |
| Média | Perfil no **Google Meu Negócio** | Ajuda a aparecer em buscas locais |
| Baixa | **API de Conversões** da Meta | Requer servidor ou integração externa |
| Baixa | Verificação do domínio no Gerenciador de Negócios da Meta | Necessária com domínio próprio, para configurar eventos |
