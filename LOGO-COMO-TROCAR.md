# Logo — como trocar quando o brandbook chegar

A logo provisória está **padronizada e marcada** em todo o site, justamente para
permitir a troca em massa. Este guia tem a receita exata.

---

## Onde a logo aparece (todas idênticas)

| Local | Arquivo |
|---|---|
| Topo (navbar) | `index.html` |
| Rodapé | `index.html` |
| Blog — navbar (×5) | `blog/index.html` e os 4 artigos em `blog/` |

Todas as instâncias têm em comum:
- **Símbolo:** o caractere `⚖` dentro de um elemento com a classe **`brand-mark`**
- **Nome:** o texto exato **`Geraldo Henrique Neto`**
- **Assinatura:** o texto exato **`Advocacia Trabalhista`**

> Cores e fontes da logo **já são tokens** do design system (`--gold`, `--font-serif`),
> então mudam automaticamente ao editar o `:root`.

---

## CENÁRIO 1 — O brandbook traz só um novo SÍMBOLO/ÍCONE

Basta estilizar a classe `.brand-mark` para exibir a nova imagem, em **2 lugares**
(o CSS embutido do `index.html` e o `blog.css`):

```css
/* esconde o glifo ⚖ e coloca a logo oficial como imagem de fundo */
.brand-mark{
  color: transparent;                 /* esconde o ⚖ */
  background: url(logo-simbolo.svg) center/contain no-repeat;
}
```
Coloque o arquivo `logo-simbolo.svg` na pasta do site. Pronto — muda em todos os lugares.

---

## CENÁRIO 2 — O brandbook traz uma LOGO COMPLETA (símbolo + nome juntos, em imagem)

Aí o ideal é trocar o conjunto por uma única imagem. Como o HTML é levemente diferente
entre topo, rodapé e blog, o jeito mais seguro é **me enviar a imagem** que eu faço a
substituição em todos os arquivos de uma vez (1 comando) e ajusto os tamanhos.

---

## CENÁRIO 3 — Mudar apenas o TEXTO (nome ou assinatura)

Como os textos são **exatamente iguais** em todos os arquivos, um find-replace resolve.
Exemplo (PowerShell, rodar na pasta do site) para trocar a assinatura:

```powershell
Get-ChildItem -Recurse -Filter *.html | ForEach-Object {
  $c = Get-Content $_.FullName -Raw -Encoding UTF8
  $c = $c -replace 'Advocacia Trabalhista','NOVO TEXTO AQUI'
  [System.IO.File]::WriteAllText($_.FullName, $c, (New-Object System.Text.UTF8Encoding($false)))
}
```
(O mesmo vale para `Geraldo Henrique Neto`, se algum dia mudar.)

---

## Não esquecer: outros lugares com o símbolo ⚖

Além da logo, o símbolo da balança também aparece (decorativo) em:
- **Favicon** — `favicon.svg` + os PNGs (gerar novos a partir da logo oficial)
- **Imagem de compartilhamento** — `og-image.jpg` (ainda a criar)
- **Selo "Sobre o Advogado"** — badge com nome + OAB (componente de credencial)
- **Painel "Como Funciona"** — ícone ⚖ no topo do empilhamento

> Quando o brandbook chegar, me avise: eu atualizo **tudo de uma vez** (logo, favicon,
> og-image e os ícones) e sincronizo as cores/fontes oficiais nos tokens.
