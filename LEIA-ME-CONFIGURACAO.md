# Guia de Configuração — Site Dr. Geraldo Henrique Neto

Este site é estático (HTML/CSS/JS) e funciona abrindo o `index.html` em qualquer navegador
ou hospedado em qualquer servidor. Abaixo, o que ainda precisa ser configurado **uma única vez**.

---

## 1. ✅ Já implementado
- **Favicon** (ícone da aba) — `favicon.svg` + PNGs.
- **Imagens otimizadas** — fotos reduzidas de ~5 MB para ~0,2 MB (carregamento rápido).
- **Fotos do advogado** — `foto-geraldo.jpg` (hero) e `foto-geraldo-sobre.jpg` (seção Sobre).
- **Formulário** — já funciona enviando os dados para o **WhatsApp** automaticamente.

---

## 2. 📋 Formulário → Google Sheets (opcional, recomendado)
Por padrão o formulário já abre o WhatsApp com os dados preenchidos. Se quiser também
**salvar cada contato numa planilha**, siga o arquivo `google-apps-script.gs` (passo a passo lá dentro).
No fim, você terá uma URL para colar no `index.html` no lugar de `SUA_URL_DO_APPS_SCRIPT_AQUI`
(há 2 ocorrências: uma no formulário e uma no chat).

---

## 3. 💬 Chat (assistente) — DECISÃO NECESSÁRIA
O chat foi montado para usar IA, mas **a chave de API não pode ficar no site** (qualquer
visitante conseguiria copiá-la e gerar cobranças na sua conta). Há duas opções seguras:

- **Opção A — Recomendada (simples e grátis):** transformar o balão de chat em um
  **atendimento direto via WhatsApp** (sem IA, sem chave, sem risco). Confiável e imediato.

- **Opção B — Manter a IA:** exige um pequeno "intermediário" (backend) que guarda a chave
  com segurança — ex.: uma *Cloudflare Worker* ou *Vercel Function* gratuita. Dá mais trabalho
  de configurar.

> Enquanto não for decidido, o chat tenta responder e, se não houver backend, encaminha
> o visitante para o WhatsApp. Me avise qual opção prefere que eu finalizo.

---

## 4. 🌐 Publicação (domínio e hospedagem)
- O site está preparado para o domínio `geraldohenriqueadvogado.com.br`.
- Hospedagens simples e gratuitas para site estático: **Netlify**, **Vercel** ou **Cloudflare Pages**
  (basta arrastar a pasta). Hospedagem paga tradicional (Hostinger/Hostgator) também funciona.
- Suba **todos** os arquivos desta pasta (index.html, favicon.*, fotos, etc.).

---

## 5. ✍️ Como editar conteúdos comuns
- **Telefone/WhatsApp:** procure por `5598982822762` no `index.html` e substitua em todas as ocorrências.
- **Depoimentos reais:** na seção Depoimentos há um MODELO comentado — copie e cole no lugar
  de um card "A publicar". Sempre com autorização do cliente (Código de Ética da OAB).
- **Textos:** edite diretamente no `index.html` (seções marcadas por comentários).

---

## 6. 🔎 Antes de publicar (checklist)
- [ ] Conferir telefone, e-mail e endereço.
- [ ] Trocar/confirmar as fotos.
- [ ] Decidir a Opção do chat (A ou B).
- [ ] (Opcional) Configurar o Google Sheets.
- [ ] Substituir a imagem de compartilhamento `og-image.jpg` (aparece ao enviar o link no WhatsApp).
