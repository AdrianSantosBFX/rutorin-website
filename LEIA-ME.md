# Rutorin · site

Home de vendas da Rutorin, construída sobre o protótipo do Figma (o visual foi renovado depois; a fonte do site agora é a Plus Jakarta Sans).
HTML, CSS e JavaScript puros: sem build, sem dependências.

## Ver no computador

Abra a pasta no VS Code e use a extensão **Live Server** (botão "Go Live"), ou rode no terminal:

```
npx serve .
```

Abrir o `index.html` com dois cliques também funciona, mas o navegador bloqueia algumas fontes nesse modo.

## Arquivos

```
index.html     conteúdo e textos de todas as seções
styles.css     visual (cores no topo, em :root)
script.js      animações, menu do celular, formulário
assets/        imagens (WebP otimizado), fonte Plus Jakarta Sans (plus-jakarta-sans.woff, variável de 200 a 800) e cursores
robots.txt     liberação para o Google
sitemap.xml    mapa do site para o Google
```

## Estrutura da home (o "jogo")

| Seção | Papel no funil |
|---|---|
| Hero · tela de título | Promessa, para quem é, CTA e garantias. É onde a venda acontece. |
| Fase 1 · Game over | O custo de deixar para depois (vende contra a inércia). |
| Fase 2 · Escolha sua classe | Streamer, dev indie ou portal: a pessoa se reconhece. |
| Fase 3 · Power-ups | Os 3 carros-chefe, o destaque do Health Check e o link para o catálogo completo. |
| Fase 4 · A quest | Processo em 4 etapas: tira o medo de dor de cabeça. |
| Fase 5 · Save files | Prova: projetos e stack. |
| Fase 6 · Continue? | Garantias: o risco fica com você. |
| Fase 7 · Dicas do NPC | Perguntas frequentes (objeções). |
| Fase final · Player 2 | CTA final com formulário. |

## Catálogo de serviços (`servicos/` e `en/services/`)

A página de serviços lista todos os pacotes, organizados pelo objetivo do cliente: diagnóstico (Health Check),
sites, comunidade e bots, planos mensais e adicionais. O português mostra os preços em **R$** e o inglês em **US$**.

**Ao mudar um preço ou um pacote, mude nos 4 lugares:** `servicos/index.html`, `en/services/index.html`
e os cards da Fase 3 em `index.html` e `en/index.html`. O teste `tests/site/links.test.mjs` avisa se o preço
de um pacote da home ficar diferente do catálogo.

## Antes de publicar: revise

1. **Preços**: estão no catálogo (`servicos/` e `en/services/`) e nos cards da home. Veja a seção acima.
2. **Promessas**: "resposta em até 24h", "poucas vagas por mês" e "ajustes incluídos" precisam ser verdade na prática.
3. **Formulário**: ative o envio de e-mails seguindo a seção "Formulário de contato" abaixo.
4. **E-mail**: crie `contact@rutorin.com` no Email Routing da Cloudflare, encaminhando para o seu Yahoo.
5. **Projetos**: a Fase 5 mostra o exemplo fictício "Pixel Pato" e o próprio rutorin.com. Troque pelo primeiro case real
   assim que tiver (mantenha sempre claro o que é exemplo e o que é trabalho de cliente).

## Formulário de contato

As mensagens do formulário chegam no **rutorin@yahoo.com**, enviadas pela própria Cloudflare (grátis, sem serviço de terceiros):

```
Visitante → formulário → /api/contato (functions/api/contato.js, roda no Cloudflare Pages)
          → Worker "rutorin-contato" (worker-contato/) → e-mail para o seu Yahoo
```

O e-mail chega com o assunto `Novo contato [🇧🇷 PT] · Classe · Nome`. É só clicar em **Responder**: a resposta vai direto
para a pessoa. O formulário tem proteção contra robôs (campo invisível e tempo mínimo na página).

**Ativar (uma vez só):**

1. Instale o **Node.js LTS** (nodejs.org), se ainda não tiver.
2. No terminal, entre na pasta do Worker e publique:
   ```
   cd worker-contato
   npx wrangler login
   npx wrangler deploy
   npx wrangler secret put DESTINO
   ```
   No último comando, digite `rutorin@yahoo.com` quando ele pedir. O e-mail fica guardado como segredo na Cloudflare,
   fora do código, então não aparece no GitHub nem no site.
3. No painel da Cloudflare: **Workers & Pages → rutorin-website → Settings → Bindings → Add → Service binding**.
   - Variable name: `CONTATO`
   - Service: `rutorin-contato`
4. Em **Deployments**, clique em **Retry deployment** no último deploy (ou faça um novo `git push`), para o site
   enxergar o binding.
5. Envie uma mensagem de teste pelo site. Na primeira vez, olhe também a pasta de **spam** do Yahoo e marque como
   "não é spam".

**Se não chegar:** abra **Workers & Pages → rutorin-contato → Logs** e envie de novo. O log mostra o motivo
(por exemplo `E_SENDER_DOMAIN_NOT_AVAILABLE`). Nesse caso, ative o envio para o domínio em **Email → Email Sending**
no painel da Cloudflare. Enquanto o envio não funcionar, o site mostra ao visitante o endereço contact@rutorin.com,
então nenhum contato se perde.

Os arquivos `LEIA-ME.md`, `README.md`, `worker-contato/` e `functions/` não abrem no navegador
(o arquivo `_redirects` manda essas URLs para a home).

## Idiomas (português e inglês)

- `index.html` é a versão em **português** (reais); `en/index.html` é a versão em **inglês** (dólares).
- Ao abrir `rutorin.com`, um pequeno script no `<head>` olha os idiomas do navegador. Se nenhum for
  português (pt-BR, pt-PT, pt-AO, pt-MZ...), a pessoa vai direto para `rutorin.com/en/`, antes de a página aparecer.
- O botão 🌐 **PT/EN** no cabeçalho (e no menu do celular) troca de versão e **guarda a escolha** no navegador.
  Da próxima vez, vale a escolha da pessoa, não a detecção.
- Robôs de busca (Google, Bing etc.) não são redirecionados. As tags `hreflang` e o `sitemap.xml` dizem ao Google
  que as duas páginas são a mesma, em idiomas diferentes, e ele mostra a certa para cada país.
- Ao editar um texto, lembre de editar nos **dois** arquivos. Os preços em dólar (US$ 149, 390, 119) são sugestões.

## Blog

```
blog/index.html                  listagem com filtros (Devlog, Tutoriais, Bastidores)
blog/comecando-a-saga/index.html post de exemplo (edite ou apague)
blog/_modelo/index.html          modelo para posts novos (não aparece no Google)
blog/feed.xml                    feed RSS
```

**Publicar um post novo**

1. Copie a pasta `blog/_modelo` e renomeie com o endereço do post (minúsculas e hífens), ex.: `blog/primeiro-triangulo/`.
2. Troque todos os textos entre `[colchetes]`, inclusive os do `<head>` (título, descrição, endereço, data e categoria).
3. Apague a linha `<meta name="robots" content="noindex">`.
4. Em `blog/index.html`, copie o card do post de exemplo (`<article class="card post-card ...">`) e ajuste.
   Os cards com cadeado ("Fase bloqueada") podem ser apagados quando tiver posts suficientes.
5. Adicione um `<item>` em `blog/feed.xml` e uma `<url>` em `sitemap.xml`.

Imagens dos posts: coloque em `assets/blog/` e use `../../assets/blog/nome.webp` dentro do post.

## Google Search Console e Google Analytics

O site já está preparado: título e descrição em cada página, endereço canônico, `hreflang`, dados estruturados
(Blog, BlogPosting e Breadcrumb), `sitemap.xml`, `robots.txt` e feed RSS.

**Search Console** (depois que o site estiver no ar):
1. Em search.google.com/search-console, adicione uma propriedade do tipo **Domínio**: `rutorin.com`.
2. O Google mostra um registro TXT. Na Cloudflare, vá em **DNS → Registros → Adicionar**, tipo `TXT`, nome `@`,
   e cole o valor. Isso verifica o domínio inteiro (com e sem www, e todos os idiomas) sem mexer no código.
3. Em **Sitemaps**, envie `https://rutorin.com/sitemap.xml`.

**Google Analytics (GA4)**:
1. Crie a propriedade em analytics.google.com e copie o ID (`G-XXXXXXXXXX`).
2. Em cada página (`index.html`, `en/index.html` e os `index.html` dentro de `blog/`), procure o bloco
   comentado "Google Analytics", troque `G-XXXXXXXXXX` pelo seu ID e apague as linhas `<!--` e `-->` em volta.
3. **Atenção:** o Analytics usa cookies não essenciais. A Política de Privacidade promete pedir consentimento antes
   de ativá-los. Então, antes de ligar o GA4, é preciso um banner de cookies e atualizar a seção "Cookies" da política.
   Alternativa sem cookies e sem banner: **Cloudflare Web Analytics**, que já está descrito na política.

## Políticas (LGPD)

```
privacidade/            Política de Privacidade (PT)     en/privacy/           (EN)
tratamento-de-dados/    Política de Tratamento de Dados  en/data-processing/   (EN)
```

- **Privacidade:** dados de quem visita o site, entra em contato ou contrata (a Rutorin é a controladora).
- **Tratamento de Dados:** dados que passam pelos projetos dos clientes (o cliente é o controlador e a Rutorin, a operadora).
  Também serve como a política simplificada de segurança da informação. Vale citar esta página nas propostas e contratos.
- Os links estão no rodapé de todas as páginas, e há um aviso curto abaixo do botão do formulário.
- **Preencha os campos destacados em amarelo** (procure por `class="todo"`): seu nome, CNPJ (se tiver), a plataforma de
  pagamento e o provedor de hospedagem de bots. Quando terminar, apague `<mark class="todo">` e `</mark>` em volta do texto.
- Sempre que mudar algo nos serviços usados (novo formulário, Analytics, pagamento), atualize a política e a data no topo.
- Os textos são um ponto de partida bem fundamentado, mas não substituem a revisão de um advogado.

## Segurança e testes automatizados

**Proteções no site:**
- `_headers`: cabeçalhos de segurança em todas as páginas (HSTS, CSP, anti-clickjacking, nosniff, Permissions-Policy).
  A CSP só libera os dois scripts embutidos no HTML, pelo hash. **Se editar esses scripts** (o que adiciona a classe `js`
  e o que detecta o idioma) ou **ativar o Google Analytics**, rode os testes: eles mostram o hash novo a colocar no `_headers`.
- `404.html`: página "Game over" para endereços inexistentes (antes, qualquer endereço mostrava a home com status 200).
- `_redirects`: esconde arquivos internos (LEIA-ME, README, wrangler.jsonc, .gitignore, código do Worker, testes).
- `/api/contato`: exige que o envio venha do próprio site (cabeçalho Origin), recusa corpo acima de 32 KB e tem
  campo-armadilha e tempo mínimo contra robôs. O e-mail sai em texto puro (sem HTML).

**Testes** (precisam só do Node 22, nada para instalar):

```
node --test "tests/unit/*.test.mjs"        # formulário: função + Worker (offline)
node --test "tests/site/*.test.mjs"        # links, âncoras, SEO, noopener, segredos (offline)
node --test "tests/seguranca/*.test.mjs"   # site NO AR: cabeçalhos, arquivos expostos, /api/contato
```

Os testes de segurança nunca enviam e-mail: só mandam entradas inválidas ou bloqueadas. Para testar outro endereço:
`BASE_URL=https://xxxx.rutorin-website.pages.dev node --test "tests/seguranca/*.test.mjs"`.

O GitHub roda tudo sozinho (`.github/workflows/testes.yml`) a cada push e **todo dia às 08:17**. Se algo quebrar ou
alguém mudar uma configuração da Cloudflare, você recebe um e-mail do GitHub avisando que o teste falhou.

**Limite de envios (ativo):** regra "Limite do formulário de contato" em Security → Security rules → Rate limiting rules.
Mais de 3 envios em 10 segundos do mesmo IP para `/api/contato` são bloqueados por 10 segundos (máximo do plano grátis).
O formulário avisa o visitante para aguardar.

**Se começar a chegar spam mesmo assim:**
1. **Turnstile** (captcha invisível e grátis) no formulário, validado no Worker.
2. **Repositório privado** no GitHub, se não quiser que o código e este LEIA-ME fiquem públicos.

## Publicar na Cloudflare

1. Envie esta pasta para um repositório no GitHub.
2. Cloudflare → **Workers & Pages → Criar → Pages → Conectar ao Git**.
3. Framework: **Nenhum**. Comando de build: *(vazio)*. Pasta de saída: `/`.
4. Em **Domínios personalizados**, adicione `rutorin.com`.

Também dá para publicar sem GitHub: **Pages → Fazer upload de ativos** e arrastar a pasta.
