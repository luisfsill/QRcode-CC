# 🔗 QR Code — Redirecionamento Dinâmico (Coração Canastra)

Microsserviço hospedado na **Vercel** que redireciona acessos de um QR Code
para uma URL controlada por variável de ambiente.  
Isso permite **trocar o destino do QR Code a qualquer momento**, sem reimprimir
o código.

---

## Como funciona

1. O QR Code aponta para a URL fixa do projeto na Vercel  
   (ex: `https://meu-projeto.vercel.app`).
2. A **Edge Function** lê a variável `REDIRECT_TARGET_URL` e faz um
   **redirect 302** para o destino configurado.
3. O cabeçalho `Cache-Control: no-store` garante que o navegador **nunca
   armazene o destino em cache**, permitindo alterações futuras imediatas.

---

## Estrutura de Arquivos

```
├── api/
│   └── index.js          # Edge Function (redirecionamento)
├── vercel.json            # Roteamento: toda requisição → /api
├── package.json
├── .gitignore
└── README.md
```

---

## Deploy na Vercel

### 1. Suba o repositório para o GitHub

```bash
git init
git add .
git commit -m "feat: microsserviço de redirecionamento dinâmico"
git remote add origin https://github.com/SEU-USUARIO/SEU-REPO.git
git push -u origin main
```

### 2. Conecte à Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login.
2. Clique em **"Add New… → Project"**.
3. Importe o repositório do GitHub que acabou de criar.
4. Clique em **Deploy** — nenhuma configuração de build é necessária.

### 3. Configure a variável de ambiente

1. No dashboard da Vercel, abra o projeto.
2. Vá em **Settings → Environment Variables**.
3. Adicione:

   | Nome                    | Valor (exemplo)                        |
   |-------------------------|----------------------------------------|
   | `REDIRECT_TARGET_URL`   | `https://www.destino-desejado.com.br`  |

4. Marque os ambientes desejados (**Production**, Preview, Development).
5. Clique em **Save**.
6. Faça um **re-deploy** (aba Deployments → ⋮ → Redeploy) para que a nova
   variável tenha efeito.

### 4. Altere o destino quando quiser

Basta editar o valor de `REDIRECT_TARGET_URL` no painel da Vercel e fazer
um novo deploy. O QR Code físico permanece o mesmo — apenas o destino muda.

---

## Testes locais (opcional)

Instale a CLI da Vercel e rode:

```bash
npm i -g vercel
vercel env pull          # baixa as variáveis do projeto
vercel dev               # inicia o servidor local
```

Acesse `http://localhost:3000` e você será redirecionado para a URL
configurada.

---

## Comportamento

| Cenário                                  | Resposta                 |
|------------------------------------------|--------------------------|
| `REDIRECT_TARGET_URL` configurada        | **302 Found** → destino  |
| `REDIRECT_TARGET_URL` **não** configurada | **500** + mensagem JSON  |

---

## Licença

MIT
