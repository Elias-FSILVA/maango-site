// Geometria do símbolo Maango (viewBox 0 0 200 200), igual ao maango-simbolo.svg
export const BODY = 'M100 52C88 30 55 28 35 60 18 88 20 130 36 148c14 14 36 8 56-8 18-14 32-28 46-28 8 0 8 10 4 20-4 10-12 18-8 24 6 4 18-4 26-16 16-22 16-60 0-78-14-16-42-22-60-12Z'
export const SHADE = 'M36 148c4-28 26-64 44-64 12 0 4 24 18 40-20 16-46 36-62 24Z'
export const LEAF = 'M104 46C100 22 120 8 152 6c-2 26-16 38-42 42Z'
export const LEAF_BASE = '106 46'

// Estágios de "Como trabalhamos": semente → broto → fruto verde → manga
export const GROW = [
  { body: 'M74 150C74 136 88 128 102 128 118 128 128 138 128 150 128 164 114 170 100 170 86 170 74 162 74 150Z', c: ['#E9D6B0', '#C29E68'], tip: [101, 128], leaf: 0.001, stem: 0 },
  { body: 'M72 142C72 120 88 110 102 110 120 110 132 122 132 142 132 162 116 172 100 172 82 172 72 162 72 142Z', c: ['#B9D98A', '#6FA94A'], tip: [104, 80], leaf: 0.5, stem: 1 },
  { body: BODY, c: ['#C2D65A', '#6FA94A'], tip: [104, 46], leaf: 0.85, stem: 0 },
  { body: BODY, c: ['#FFB41F', '#F77F00'], tip: [104, 46], leaf: 1, stem: 0 },
]

export const EMAIL = 'contato@maango.com.br'
