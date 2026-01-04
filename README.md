# Market-Insight Pro Backend

## Como Usar

### 1. Instalar Dependências
Abra o terminal na pasta `backend` e execute:
```bash
npm install
```

### 2. Iniciar o Servidor
```bash
npm start
```

Ou no Windows, basta dar duplo-clique em `start.bat`

### 3. Testar
Abra no navegador: http://localhost:3001

Teste um item: http://localhost:3001/api/item/MLB3444315887

### 4. Usar com a Extensão
1. Mantenha o backend rodando
2. Recarregue a extensão no Chrome (`chrome://extensions`)
3. Abra qualquer produto do Mercado Livre
4. A data de criação deve aparecer!

## Endpoints

| Endpoint | Descrição |
|----------|-----------|
| `GET /` | Health check |
| `GET /api/item/:id` | Dados do item (inclui date_created) |
| `GET /api/product/:id` | Dados do produto de catálogo |
| `GET /api/search?q=termo` | Busca de produtos |
| `GET /api/seller/:id` | Informações do vendedor |

## Deploy em Produção

Para deploy gratuito, recomendo:
- **Railway**: https://railway.app
- **Render**: https://render.com
- **Fly.io**: https://fly.io

Após deploy, atualize a URL no arquivo `extension/background.js`:
```javascript
const BACKEND_URL = 'https://seu-app.railway.app';
```
