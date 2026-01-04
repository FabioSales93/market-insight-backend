# 🚀 Deploy do Backend - Guia Passo a Passo

## Opção 1: Railway (Recomendado - Mais Fácil)

### Passo 1: Criar conta no Railway
1. Acesse: **https://railway.app**
2. Clique em **"Login"**
3. Faça login com sua conta **GitHub**

### Passo 2: Criar novo projeto
1. No dashboard, clique em **"New Project"**
2. Selecione **"Deploy from GitHub repo"**
3. Se for a primeira vez, autorize o Railway a acessar seus repositórios

### Passo 3: Subir o código para o GitHub
Se ainda não tem o código no GitHub:

1. Crie um novo repositório no GitHub: https://github.com/new
2. Nome sugerido: `market-insight-backend`
3. Deixe público ou privado (Railway funciona com ambos)
4. **NÃO** inicialize com README

5. No terminal, na pasta `backend`:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/market-insight-backend.git
git push -u origin main
```

### Passo 4: Conectar ao Railway
1. Volte ao Railway e selecione o repositório `market-insight-backend`
2. Clique em **"Deploy Now"**
3. Aguarde o build (1-2 minutos)

### Passo 5: Obter a URL
1. Após o deploy, clique no serviço
2. Vá em **"Settings"** → **"Domains"**
3. Clique em **"Generate Domain"**
4. Você terá uma URL tipo: `https://market-insight-backend-production.up.railway.app`

### Passo 6: Atualizar a Extensão
Edite o arquivo `extension/background.js` e troque:
```javascript
const BACKEND_URL = 'http://localhost:3001';
```
Por:
```javascript
const BACKEND_URL = 'https://SUA-URL.up.railway.app';
```

### Passo 7: Recarregar a Extensão
1. Vá em `chrome://extensions`
2. Clique em Recarregar na extensão
3. Teste em um produto do Mercado Livre!

---

## Opção 2: Render (Alternativa Gratuita)

### Passo 1: Criar conta
1. Acesse: **https://render.com**
2. Faça login com GitHub

### Passo 2: Novo Web Service
1. Clique em **"New +"** → **"Web Service"**
2. Conecte seu repositório GitHub
3. Configure:
   - **Name**: `market-insight-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: `Free`

4. Clique em **"Create Web Service"**

### Passo 3: Obter URL
Após o deploy, sua URL será algo como:
`https://market-insight-api.onrender.com`

---

## Opção 3: Fly.io (Mais técnico)

```bash
# Instalar CLI
curl -L https://fly.io/install.sh | sh

# Login
fly auth login

# Na pasta backend
fly launch

# Deploy
fly deploy
```

---

## ⚠️ Notas Importantes

### Railway Free Tier
- 500 horas/mês de execução (suficiente para uso pessoal)
- $5 de crédito grátis por mês
- Sleep automático após 30min sem uso (acorda em ~5s)

### Render Free Tier
- Sleep após 15min sem uso
- Primeiro request após sleep pode demorar ~30s
- Ilimitado em uso de horas

### Para uso comercial/intensivo
Considere upgrade para plano pago (~$5-7/mês)

---

## 🧪 Testar o Deploy

Após obter sua URL, teste:
```
https://SUA-URL/api/item/MLB3444315887
```

Deve retornar JSON com `date_created`!
