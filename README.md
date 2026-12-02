# Maximos Impressoras — Central de Chamados

Sistema web em **Astro + Tailwind CSS**, publicado na **Cloudflare Workers** com banco **Cloudflare D1**, para a Maximos Impressoras controlar chamados de manutenção de impressoras, clientes, técnicos e impressoras (com número de série e chave PrintWayy).

## Dois tipos de login

| Perfil | Como entra | O que pode fazer |
|---|---|---|
| **Administrador** | Usuário e senha das variáveis `ADMIN_USER` e `ADMIN_PASSWORD` do Worker | Tudo: abrir chamados, cadastrar clientes, técnicos e impressoras, passar chamado para um técnico, fechar, reabrir e excluir |
| **Técnico** | Usuário e senha que o admin define no **cadastro do técnico** | Só vê os chamados **atribuídos a ele**, escreve o que foi feito e **finaliza**. Pode trocar a própria senha. Não acessa cadastros nem chamados de outros técnicos |

- Técnico **inativo** não consegue entrar. Ao desativar ou trocar a senha de um técnico, ele é desconectado na hora.
- Depois de finalizado pelo técnico, só o admin consegue reabrir o chamado.
- Senhas dos técnicos ficam guardadas com hash (PBKDF2), nunca em texto puro.
- 5 tentativas de senha erradas seguidas bloqueiam aquele usuário por 15 minutos.
- A sessão dura 7 dias (botão **Sair** no menu).

## Páginas

| Rota | Quem | O que faz |
|---|---|---|
| `/login` | todos | Tela de entrada |
| `/` | admin | Chamados abertos e fechados, indicadores, busca por OS, cliente ou nº de série |
| `/atendimentos/novo` | admin | Abrir chamado: cliente, impressora, assunto, problema, prioridade e técnico |
| `/atendimentos/:id` | admin | Tela completa do chamado (ajustar técnico/prioridade, relatório, fechar, reabrir, excluir) |
| `/cadastros/clientes` | admin | Clientes |
| `/cadastros/tecnicos` | admin | Técnicos + **usuário e senha de acesso** de cada um |
| `/cadastros/impressoras` | admin | Impressoras (nº de série, chave PrintWayy) e vínculo com cliente |
| `/tecnico` | técnico | Meus chamados: "Para atender" e "Finalizados" |
| `/tecnico/chamados/:id` | técnico | Problema, cliente, impressora e o campo **"O que foi feito"** com *Salvar andamento* e *Finalizar chamado* |
| `/tecnico/senha` | técnico | Trocar a própria senha |

## Como rodar no PC (Windows)

Precisa do [Node.js 22+](https://nodejs.org).

```bash
cd "E:\Maximos impressoras"
npm install
copy .env.example .dev.vars   # e troque a senha do admin dentro do .dev.vars
npm run preview               # http://localhost:8787 (simula a Cloudflare, com login)
```

Entre com o usuário/senha do admin que está no `.dev.vars`, cadastre um técnico com usuário e senha e teste o login dele numa janela anônima.

## Publicar na Cloudflare (Workers)

1. Suba a pasta para um repositório novo no GitHub (ex.: `maximos-impressoras`).
2. No painel da Cloudflare: **Compute > Workers & Pages > Create application > Import a repository**, escolha o repositório.
3. Build command: `npx astro build` · Deploy command: `npx wrangler deploy`
4. Em **Build variables**: `SITE_URL` = endereço do site (ex.: `https://maximos-impressoras.SEU-USUARIO.workers.dev` ou seu domínio).
5. Depois do primeiro deploy, no Worker: **Settings > Variables and Secrets**, adicione `ADMIN_USER` e `ADMIN_PASSWORD` como **Secret**. **Sem isso ninguém consegue entrar como admin** (a tela de login avisa).
6. Cada `git push` publica uma nova versão automaticamente.

### Banco de dados (Cloudflare D1)

- No primeiro deploy a Cloudflare **cria o banco `maximos-db` sozinha**, e o sistema **cria as tabelas no primeiro acesso**.
- É um banco **separado** do da Microbit: os dados das duas empresas não se misturam.
- Estrutura das tabelas: `migrations/0001_inicial.sql` (clientes, técnicos com login, impressoras, atendimentos, sessões e tentativas de login).
- Para ver os dados: painel da Cloudflare > **Storage & Databases > D1** > `maximos-db`.
- Backup: o D1 restaura o banco em qualquer ponto dos últimos 7 dias (Time Travel).
- Localmente é usado um D1 simulado na pasta `.wrangler/`.

Se o deploy não conseguir criar o banco, crie em **Storage & Databases > D1 > Create** com o nome `maximos-db` e, no Worker, em **Configurações > Associações > Banco de dados D1**, use o nome de variável `DB`.

## Configuração

Os dados da empresa (nome, cidade Itajaí/SC, serviços) ficam em **`src/config.ts`**.

## SEO

Como o sistema é interno e tudo fica atrás do login, `indexar: false` em `src/config.ts` deixa o site fora do Google (`robots.txt` com `Disallow: /` e `noindex`). As meta tags, Open Graph e Schema.org continuam no código caso você queira mudar isso.
