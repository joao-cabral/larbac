# Deploy para a VPS

O site e compilado no GitHub Actions e publicado como arquivos estaticos na VPS.
Uma nova versao e enviada sempre que uma tag `v*.*.*` ou `release-*` e criada.

## Infraestrutura

- Aplicacao estatica servida por Nginx em container
- Proxy reverso e SSL gerenciados na VPS
- Dominio principal: `larbac.me`

O Node.js, pnpm e Puppeteer sao usados somente no GitHub Actions. A VPS recebe
apenas o resultado gerado em `dist/`.

## GitHub Secrets

Configure em **Settings > Secrets and variables > Actions**:

```text
VPS_HOST=<endereco da VPS>
VPS_USERNAME=<usuario de deploy>
VPS_PORT=<porta SSH>
VPS_SSH_KEY=<chave privada exclusiva do deploy>
VPS_KNOWN_HOSTS=<chave publica SSH da VPS>
```

## DNS

Antes do primeiro deploy com SSL, configure:

```text
larbac.me      A      <endereco da VPS>
www.larbac.me  CNAME  larbac.me
```

O proxy da VPS emite e renova automaticamente o certificado Let's Encrypt.
Enquanto o dominio estiver em `NXDOMAIN`, a ativacao do SSL falhara.

## Publicar

```bash
git tag v1.0.15
git push origin v1.0.15
```

O deploy mantem as tres releases anteriores para rollback.

## Verificacao

```bash
docker ps --filter name=larbac-web
docker logs --tail 100 larbac-web
curl -I https://larbac.me
```

## Idiomas

O português fica na raiz (`/trabalhos`) e o inglês em `/en/` (`/en/trabalhos`).
Os textos ficam em `src/i18n/` e, nos estudos de caso, em `src/case-studies/`.
O currículo usa `/curriculo` e `/curriculum`. Rotas inexistentes em `/en/`
mostram a 404 em inglês.

## Testes

Os testes em `scripts/*.test.mjs` abrem o site no Chrome, então precisam do
build servido pelo mesmo Nginx da produção em `http://127.0.0.1:4321`:

```bash
pnpm run build
docker run -d --rm --name larbac-local -p 4321:80 \
  -v "$PWD/dist:/srv/larbac/current/dist:ro" \
  -v "$PWD/deploy/nginx.conf:/etc/nginx/conf.d/default.conf:ro" \
  nginx:1.28-alpine
pnpm test
```

Para testar outro endereço, use `PORTFOLIO_URL=http://... pnpm test`.

## Currículo com telefone

O telefone não fica no repositório nem no site publicado. Para gerar os PDFs
com telefone, usados nas candidaturas, crie `.env.private` (fora do git) com
`CV_PHONE="+55 92 90000-0000"` e rode:

```bash
pnpm cv:privado
```

Os arquivos saem em `private/curriculo.pdf` e `private/curriculum.pdf`.

## Versões para IA

O build gera, além do HTML:

- `/curriculo.pdf` e `/curriculum.pdf`, com as imagens de compartilhamento
  `/curriculo.png` e `/curriculum.png` (`scripts/resume-to-pdf.mjs`)
- um `.md` ao lado de cada página que tem
  `<link rel="alternate" type="text/markdown">`, mais `/llms.txt` e
  `/llms-full.txt` (`scripts/build-markdown.mjs`)
- `/sitemap-index.xml` (`@astrojs/sitemap`)

O Nginx entrega o `.md` quando o cabeçalho `Accept` pede `text/markdown`:

```bash
curl -H 'Accept: text/markdown' https://larbac.me/curriculo/
curl https://larbac.me/llms.txt
```

## Rollback

Na VPS, escolha uma release anterior e altere o link `current` conforme a
estrutura configurada no workflow.

```bash
docker restart larbac-web
```
