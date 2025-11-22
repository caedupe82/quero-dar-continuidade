
# BOLÃOCLUB — PWA (React + Vite + Tailwind) com integração QUINA via CAIXA (proxy) + CSV fallback

## Como rodar localmente
1) Instale Node.js (LTS): https://nodejs.org
2) No terminal, dentro da pasta do projeto:
```bash
npm install
npm run dev
```
3) Abra o endereço informado (ex.: http://localhost:5173).

> Importante: durante `npm run dev` o Vite aplica um **proxy** para evitar CORS e permitir chamadas a:
> `/api/quina`  →  `https://servicebus2.caixa.gov.br/portaldeloterias/api/quina`

## Configuração da fonte
- Ir em **Admin → Configurações** e escolher:
  - **CAIXA (via proxy local)**: usa o endpoint de produção da CAIXA, através do proxy do Vite (funciona no modo `dev`).
  - **CSV**: informe uma URL de CSV (ou use `/data/quina_sample.csv` incluído no projeto).

## Formato CSV
Cabeçalho (separador `;` ou `,`):
```
concurso;data;bola1;bola2;bola3;bola4;bola5
```

## PWA
- `public/manifest.webmanifest` e `public/sw.js` já inclusos.

## Observações
- A API oficial do portal pode sofrer mudanças e/ou aplicar rate limit. O código faz _fallback_ para dados já salvos ou CSV quando algo falha.
- Em produção (sem o dev server), use a opção CSV ou publique um backend/proxy próprio.
