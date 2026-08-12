# Design System — Site Dr. Geraldo Henrique Neto

Todo o visual do site é controlado por **design tokens** (variáveis CSS) definidos
em um único lugar: o bloco `:root` no topo do `<style>` principal do `index.html`.

---

## 🎨 Como aplicar o BRANDBOOK (quando chegar)

Abra o `index.html`, localize o bloco **`:root`** (logo no início do `<style>`).
Na seção **"🎨 BRANDBOOK — ALTERE APENAS ESTES VALORES"**, troque só estas linhas:

| Token | O que é | Exemplo atual |
|---|---|---|
| `--brand-rgb` | Cor principal (dourado) em RGB | `200, 164, 90` |
| `--brand-light` | Tom claro da cor principal (hover) | `#DFC07E` |
| `--surface-rgb` | Preto/fundo base em RGB | `9, 8, 10` |
| `--text-rgb` | Cor do texto (creme) em RGB | `244, 239, 228` |
| `--text-dim-rgb` | Texto suave/secundário em RGB | `176, 168, 152` |
| `--font-serif` | Fonte dos títulos | `'Cormorant Garamond', …` |
| `--font-sans` | Fonte do corpo | `'Raleway', …` |

> ⚠️ Use **RGB** (ex.: `200, 164, 90`) e não hexadecimal nesses tokens `*-rgb`,
> porque eles alimentam transparências em todo o site (`rgba(var(--brand-rgb), 0.x)`).
> Para converter um hex para RGB, qualquer conversor online resolve.

Ao trocar esses ~7 valores, **o site inteiro se atualiza** automaticamente:
botões, bordas, sombras, textos, ícones, hovers — tudo deriva daqui.

### Trocar as fontes
1. Atualize o `<link>` do Google Fonts no `<head>` (ou hospede localmente).
2. Ajuste `--font-serif` / `--font-sans` no `:root`.

---

## 📐 Tokens disponíveis

**Cores**
- Marca: `--gold`, `--gold-light`, `--gold-dim`, `--gold-line`, `--gold-rgb`
- Superfícies: `--black`, `--black2`, `--black3`, `--black-rgb`
- Texto: `--cream`, `--cream-dim`, `--cream-dim-rgb`
- Semânticas: `--color-success`, `--color-error`, `--color-whatsapp`, `--color-whatsapp-dark`

**Raio:** `--radius-sm` (10px) · `--radius` (14px) · `--radius-pill` (999px)

**Sombra:** `--shadow-soft` · `--shadow-gold`

**Espaçamento (base 4px):** `--space-1` … `--space-20`

**Tipografia:** `--fs-eyebrow`, `--fs-body`, `--fs-h3`, `--fs-h2`, `--fs-h1`
e pesos `--fw-light` (300) … `--fw-bold` (700)

**Movimento:** `--ease`, `--dur-fast`, `--dur`, `--dur-slow`

---

## 🧩 Padrões de componentes
- **Botões:** `.btn-primary` (preenchido), `.btn-outline` (contorno), formato pílula.
- **Cards:** `.servico-card`, `.dep-card`, `.stat-item` — cantos `--radius`, elevação no hover.
- **Seções:** cabeçalho com `.section-eyebrow` + `.section-title` (com `<em>` dourado em itálico).
- **Texto só p/ SEO/leitores de tela:** classe `.sr-only`.

---

## ✅ Boas práticas ao editar
- **Sempre use tokens** em vez de cores cruas. Ex.: `color:var(--gold)`, `rgba(var(--gold-rgb), .2)`.
- Mantenha **um único `:root`** (o do topo) como fonte da verdade.
- Para uma nova transparência do dourado: `rgba(var(--gold-rgb), 0.NN)`.
