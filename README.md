# Site da Maango

Stack: **React 19 + Vite 8**, **Tailwind CSS v4**, **GSAP 3.15** (ScrollTrigger, SplitText, MorphSVG, DrawSVG — todos gratuitos desde a 3.13) e **Lenis** (rolagem suave).

## Rodar
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/ (estático, abre em qualquer hospedagem: Vercel, Netlify, Hostinger...)
```
A pasta `dist/` já vem compilada.

## Onde fica cada interação
- `src/components/Hero.jsx` — manga segue o cursor, folha balança com a velocidade, clique faz a manga pular e soltar folhas; entrada do título com SplitText e desenho do símbolo com DrawSVG.
- `src/components/Nav.jsx` — o wordmark "maango" se recolhe no símbolo ao rolar e abre no hover.
- `src/components/Grow.jsx` — "Como trabalhamos": semente → broto → manga verde → manga madura (MorphSVG + pin).
- `src/components/Statement.jsx` — palavras acendem com a leitura.
- `src/components/Products.jsx` — linha laranja revela a seção escura.
- `src/components/Contact.jsx` — pomar com física: mangas caem, o cursor empurra, clique colhe outra.
- `src/lib/useMagnet.js` — botões magnéticos.

Tudo respeita `prefers-reduced-motion` (sem Lenis, sem pin, estados finais estáticos).

## Para confirmar antes de publicar
- E-mail `contato@maango.com.br` (em `src/brand.js`).
- Frase "fundado em 2026" e exemplos fictícios nos mockups (pedidos, "Ana").
