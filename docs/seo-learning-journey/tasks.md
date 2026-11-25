# Tasks

| # | Tarefa | Definição de pronto |
|---|--------|---------------------|
| T1 | Remover `noindex` de learning-journey.html | Nenhuma meta robots com noindex/nofollow na página |
| T2 | Adicionar canonical, description e Open Graph | Canonical = `https://eversonrubira.github.io/learning-journey.html`; description 50-160 chars |
| T3 | Criar `robots.txt` | Permite tudo e contém `Sitemap: https://eversonrubira.github.io/sitemap.xml` |
| T4 | Criar `sitemap.xml` | XML válido, com `/` e `/learning-journey.html`, sem `/roadmap-ia/` |
| T5 | Link crawlable na home | `<a href="/learning-journey.html">` no rodapé, visível sem JS, PT e EN |
| T6 | Testes automáticos | `node --test tests/*.mjs` falha se T1, T2, T4 ou T5 regredirem |
| T7 | Verificação final e ações manuais | Checklist preenchido; passos do Search Console / Bing descritos |
