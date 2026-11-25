# Spec: descoberta e indexação de learning-journey.html

## Problema
https://eversonrubira.github.io/learning-journey.html abre no navegador, mas motores de busca e ferramentas de web search não a encontram.

## Causa raiz
A página pede explicitamente para NÃO ser indexada, e nada ajuda um crawler a descobri-la.

Evidências (inspeção do repositório, branch main):
1. `learning-journey.html` tem `<meta name="robots" content="noindex">` (linha 6). Este é o bloqueio principal: mesmo que o Google a rastreie, não a indexa. Foi posto de propósito quando a página era só para partilhar com recrutadores.
2. Não existe `robots.txt` nem `sitemap.xml`. Sem sitemap não há sinal de descoberta nem de URL canónica.
3. Não há `<link rel="canonical">`, `<meta name="description">` nem Open Graph na página.
4. Link interno fraco: na home, o único link está dentro de `<section id="ai-journey" hidden>` e num botão flutuante `display:none` até o JS carregar `public.json`. No HTML inicial não há nenhum `<a href>` visível para a página. É praticamente uma orphan page.

Não são problema (verificado):
- Deploy: workflow `deploy.yml` publica a raiz com `upload-pages-artifact path: .`; um `robots.txt` e um `sitemap.xml` na raiz serão servidos.
- Sem Jekyll (`_config.yml`), sem `CNAME`, sem domínio personalizado: o único host é `eversonrubira.github.io`, em HTTPS. Não há questão www/non-www.
- Conteúdo principal está no HTML inicial: um único `<h1>`, método e três princípios, texto em PT. Só o bloco "Agora/Competências/A seguir" vem por JS (`public.json`) e continua escondido se falhar.
- Nenhum JavaScript bloqueia crawlers.

## Crawling vs indexação vs descoberta vs ranking
- Descoberta: o crawler precisa de um link ou sitemap para chegar à URL. Hoje não tem (ponto 2 e 4).
- Crawling: permitido por omissão (sem robots.txt). Não é o problema.
- Indexação: bloqueada pelo noindex (ponto 1).
- Ranking: fora do âmbito. Uma página nova, num domínio pessoal, com pouco texto, pode ser indexada e mesmo assim não aparecer em pesquisas genéricas.

## Requisitos
R1. Remover `noindex` de `learning-journey.html`.
R2. Declarar a URL canónica `https://eversonrubira.github.io/learning-journey.html`.
R3. Title e meta description adequados; Open Graph básico.
R4. `robots.txt` que permite crawling e aponta para o sitemap.
R5. `sitemap.xml` com a home e a Learning Journey. O roadmap privado (`/roadmap-ia/`) fica FORA e mantém `noindex`.
R6. Link `<a href>` real e visível no HTML inicial da home para a página.
R7. Testes automáticos que falham se R1, R2, R5 ou R6 regredirem.

## Critérios de aceitação
- A1. `learning-journey.html` não contém noindex/nofollow.
- A2. Canonical igual à URL pública; exatamente um `<h1>`; description entre 50 e 160 caracteres.
- A3. `sitemap.xml` é XML válido e contém a URL da Learning Journey e não contém `/roadmap-ia/`.
- A4. `robots.txt` não bloqueia `/` e tem a linha `Sitemap:`.
- A5. A home tem `<a href="/learning-journey.html">` fora de qualquer elemento `hidden`.
- A6. Links internos absolutos de `index.html` e `learning-journey.html` apontam para ficheiros que existem.
- A7. `node --test tests/*.mjs` passa.

## Alterações necessárias
`learning-journey.html`, `index.html` (link no rodapé), novo `robots.txt`, novo `sitemap.xml`, novo `tests/seo.test.mjs`.

## Alterações que NÃO são necessárias
- Dados estruturados (JSON-LD): não acrescentam descoberta para uma página deste tipo.
- Renderização no servidor ou pré-render do bloco dinâmico: o conteúdo principal já está no HTML.
- Mudar domínio, redirects ou trailing slash: a URL `.html` responde 200 diretamente.
- Alterar layout, texto ou o roadmap privado.

## Limites
Corrigir o código torna a página elegível para ser descoberta e indexada. Não garante que será indexada nem quando. Isso depende do Google/Bing e só se confirma no Search Console / Bing Webmaster Tools.
