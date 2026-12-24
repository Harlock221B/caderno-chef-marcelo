# caderno-chef-marcelo

Aplicação web editorial para apresentar a receita de **Cheesecake Cremoso com Calda de Morango**, conduzida pelo mascote chibi **Chef Marcelo**.

## Recursos

- **Identidade editorial** em tons creme (`#FFFDF9`), branco e vermelho morango (`#D93848`).
- **Mascote Chef Marcelo** integrado no hero, no card especial **Dicas do Tio Marcelo**, no rodapé e no selo oficial do PDF.
- **Ingredientes interativos** divididos em Base Assada, Recheio Cremoso com Gelatina e Calda de Morango, com checkboxes e barra de progresso.
- **Modo de Preparo numerado** destacando os tempos de cada etapa (forno, gelatina em intervalos de 15–30s sem ferver, calda em fogo baixo por 15–18 min e geladeira por 4–6h).
- **Edição inline** com salvamento automático no `localStorage`.
- **Download em PDF** formatado (A4) com jsPDF, preservando todas as edições e incluindo o selo do Chef Marcelo.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS
- Lucide React
- jsPDF

## Como executar

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000` no navegador.
