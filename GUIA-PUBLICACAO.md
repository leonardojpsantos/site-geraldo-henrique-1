# Guia de Publicação — Site Dr. Geraldo Henrique Neto

Passo a passo para colocar o site no ar. O site é **estático** (HTML/CSS/JS), então
publicar é rápido e barato (há opções gratuitas).

---

## ✅ PARTE 1 — Antes de publicar (revisão final)

- [ ] Conferir **telefone/WhatsApp** (hoje: (98) 98282-2762) em todo o site
- [ ] Conferir **OAB** (OAB/MA 13.019) e nome completo
- [ ] Confirmar as **fotos** (`foto-geraldo.jpg` e `foto-geraldo-sobre.jpg`)
- [ ] Decidir o **chat/WhatsApp** (hoje o botão já abre o WhatsApp — ok)
- [ ] (Opcional) Configurar o **Google Sheets** do formulário — ver `google-apps-script.gs`
- [ ] (Quando houver) Trocar o **brandbook/logo** — ver `LOGO-COMO-TROCAR.md`
- [ ] (Recomendado) Criar a imagem de compartilhamento **`og-image.jpg`** (1200×630)

### Arquivos que VÃO para o servidor
```
index.html · 404.html · politica-de-privacidade.html
blog/ (index + 4 artigos)
blog.css · fonts.css · fonts/ (pasta com as fontes)
favicon.svg · favicon-32.png · apple-touch-icon.png · icon-512.png
foto-geraldo.jpg · foto-geraldo-sobre.jpg
robots.txt · sitemap.xml
.htaccess   (somente hospedagem Apache)
```
### Arquivos que NÃO precisam ir (são internos)
```
google-apps-script.gs · todos os arquivos .md (guias) · a pasta .claude
```

---

## 🌐 PARTE 2 — Registrar o domínio

- O site está preparado para **geraldohenriqueadvogado.com.br**.
- Registre em **registro.br** (domínios .br). Custo ~R$ 40/ano.
- Já tem o domínio? Pule para a hospedagem.

---

## 🚀 PARTE 3 — Escolher a hospedagem

### Opção A — Netlify (recomendada: grátis, simples, rápida)
1. Crie conta em **netlify.com**.
2. Menu **Add new site → Deploy manually**.
3. **Arraste a pasta do site** para a área indicada. Pronto, está no ar (URL provisória).
4. **HTTPS, compressão e a página 404 já funcionam automaticamente** (não precisa do `.htaccess`).
5. Para usar o domínio próprio: **Domain settings → Add custom domain** → siga as instruções de DNS.

> Vercel e Cloudflare Pages funcionam de forma muito parecida — todas gratuitas e ótimas.

### Opção B — Hospedagem tradicional (cPanel/Hostinger/Hostgator)
1. Contrate um plano de hospedagem + aponte o domínio para ela.
2. Acesse o **Gerenciador de Arquivos** (ou FTP) e entre na pasta **`public_html`**.
3. **Envie todos os arquivos** da lista acima (incluindo a pasta `fonts/`, `blog/` e o `.htaccess`).
   - ⚠️ O `.htaccess` é um arquivo **oculto** — ative "mostrar ocultos" no gerenciador/FTP.
4. O `.htaccess` cuida de HTTPS, 404, compressão e cache automaticamente.
5. Ative o **SSL/HTTPS** gratuito (Let's Encrypt) no painel da hospedagem.

---

## 🔗 PARTE 4 — Apontar o domínio (DNS)
- **Netlify/Vercel/Cloudflare:** eles te dão os registros (ou nameservers) para colar no registro.br.
- **Hospedagem tradicional:** o provedor informa o IP/nameservers para apontar no registro.br.
- A propagação leva de minutos a algumas horas.

---

## 🔎 PARTE 5 — Depois de publicar

- [ ] Abrir o site e testar no **celular e no computador**
- [ ] Testar o **formulário** e o **botão de WhatsApp**
- [ ] Conferir a **calculadora** e o **FAQ**
- [ ] **Google Search Console** → adicionar o site e enviar o `sitemap.xml` (ver `GUIA-GOOGLE-BUSINESS-SEO.md`)
- [ ] **Google Business Profile** → criar e verificar (maior impacto local!)
- [ ] Validar o SEO técnico:
  - **PageSpeed Insights** (pagespeed.web.dev) — nota de performance
  - **Rich Results Test** (search.google.com/test/rich-results) — structured data
  - **Teste de responsividade** em vários aparelhos
- [ ] (Opcional) Configurar uma ferramenta de **analytics** (ex.: Plausible — privacy-friendly)

---

## 🆘 Dúvidas comuns
- **"Mudei um arquivo, e agora?"** No Netlify, arraste a pasta de novo (ou conecte ao GitHub para deploy automático). Na hospedagem tradicional, reenvie o arquivo alterado.
- **"O site não atualiza."** É cache do navegador — faça **Ctrl + F5**.
- **"Quero editar os artigos sozinho."** Veja a opção de painel (Decap CMS) que comentamos — posso configurar quando o site estiver no Netlify.

---

> Quando definir a hospedagem e o domínio, me avise: ajudo com o que for preciso
> (DNS, verificação do Search Console por meta tag, ajustes finais).
