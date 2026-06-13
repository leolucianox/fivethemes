# fivethemes

**Um template, cinco identidades.** Template de portfólio/landing em Next.js com
um motor de componentes fixo e **5 temas (presets) trocáveis** — cada um com seu
próprio conteúdo, cores, tipografia e metadados. Troque a "pele" inteira do site
mudando **uma variável de ambiente**, ou pré-visualize todas ao vivo pelo switcher.

![Os cinco temas](marketing/capa-5-temas.png)

## Troca de tema ao vivo

![Switcher trocando os temas](marketing/switcher-demo.gif)

## Os temas

| Preset | Vibe | Acento | Fonte de título |
|---|---|---|---|
| `larissa` | Tatuadora & fotografia oceânica (claro/quente) | rust | Baby Doll |
| `atelier` | Arquitetura & interiores (claro/neutro) | moss | Cormorant Garamond |
| `pulse` | DJ / música eletrônica (escuro elétrico) | rosa | Bebas Neue |
| `fogo` | Restaurante de cozinha de fogo (escuro quente) | brasa | Fraunces |
| `devfolio` | Portfólio de dev (escuro tech) | menta | Space Grotesk |

> Só o preset **larissa** traz fotos próprias. Os demais usam um pequeno conjunto
> de fotos de exemplo (em `public/fotos/<pasta>`), reutilizadas pelos slots — é só
> trocar pelas suas.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (config-less, via `@tailwindcss/postcss`)
- **Framer Motion** (animações) · **Lenis** (scroll suave) · **lucide-react** (ícones)
- Bilíngue **PT/EN** (default PT)

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
```

## Escolhendo o tema

```bash
# .env.local — define a pele do deploy (sem flash, metadados corretos)
NEXT_PUBLIC_PRESET=atelier        # larissa | atelier | pulse | fogo | devfolio
NEXT_PUBLIC_SHOW_SWITCHER=false   # esconde o switcher em produção
```

Sem `NEXT_PUBLIC_PRESET` o site abre no `larissa` com o switcher ligado (modo demo).

## Deploy (Vercel)

1. Importe o repositório no Vercel (framework detectado automaticamente: Next.js).
2. Node **22.x** (definido em `package.json` → `engines`).
3. (Opcional) defina `NEXT_PUBLIC_PRESET` e `NEXT_PUBLIC_SHOW_SWITCHER` nas
   Environment Variables do projeto.

As versões de `next`/`react`/`react-dom` estão **fixas** e há `package-lock.json`
versionado, então o `npm ci` do Vercel instala exatamente o mesmo conjunto que
buildou aqui.

## Como adicionar/editar um tema

Todo o conteúdo vive em `lib/presets/*.ts` (um arquivo por tema). Para criar uma
pele nova: copie um preset existente, ajuste `meta`/`theme`/`brand`/`content`, e
registre uma linha em `lib/presets/index.ts`. Detalhes completos em `CLAUDE.md`.
