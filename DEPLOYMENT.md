# Guia de Deployment - FORTE

## 📋 Pré-requisitos para Produção

### Ambiente de Desenvolvimento
- Node.js 18+
- npm ou yarn
- Git

### Serviços Externos (Recomendados)
- **Vercel** ou **Netlify** para hosting
- **Supabase** para banco de dados
- **OpenWeatherMap API** para dados meteorológicos reais

## 🚀 Deployment na Vercel (Recomendado)

### 1. Preparação do Projeto

```bash
# Certifique-se de que o build funciona
npm run build

# Teste o build localmente
npm run start
```

### 2. Deploy via Vercel CLI

```bash
# Instale a Vercel CLI
npm i -g vercel

# Faça login na Vercel
vercel login

# Deploy do projeto
vercel

# Para deploy de produção
vercel --prod
```

### 3. Deploy via GitHub

1. Faça push do código para o GitHub
2. Conecte o repositório na Vercel
3. Configure as variáveis de ambiente
4. Deploy automático a cada push

### 4. Variáveis de Ambiente

Crie um arquivo `.env.local` ou configure na Vercel:

```env
# API do Clima (opcional)
NEXT_PUBLIC_WEATHER_API_KEY=your_openweather_api_key

# Supabase (para integração futura)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Configurações da aplicação
NEXT_PUBLIC_APP_NAME=FORTE
NEXT_PUBLIC_APP_VERSION=1.0.0
```

## 🌐 Deployment em Outros Provedores

### Netlify

```bash
# Build do projeto
npm run build

# Deploy via Netlify CLI
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=.next
```

### AWS Amplify

1. Conecte o repositório GitHub
2. Configure o build:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
   ```

### Docker

```dockerfile
# Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

```bash
# Build e run do container
docker build -t forte-app .
docker run -p 3000:3000 forte-app
```

## 🔧 Configurações de Produção

### 1. Otimizações do Next.js

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  images: {
    domains: ['example.com'],
    formats: ['image/webp', 'image/avif'],
  },
  experimental: {
    optimizeCss: true,
  },
}

module.exports = nextConfig
```

### 2. Configurações de Performance

```javascript
// Lazy loading de componentes pesados
const HeavyComponent = dynamic(() => import('./HeavyComponent'), {
  loading: () => <p>Loading...</p>,
})

// Otimização de imagens
import Image from 'next/image'

<Image
  src="/image.jpg"
  alt="Description"
  width={500}
  height={300}
  priority={false}
  placeholder="blur"
/>
```

### 3. SEO e Meta Tags

```javascript
// app/layout.tsx
export const metadata = {
  title: 'FORTE - Fibra Óptica Underground',
  description: 'Sistema de gerenciamento de obras de fibra óptica',
  keywords: 'fibra óptica, obras, gerenciamento, dashboard',
  authors: [{ name: 'Equipe FORTE' }],
  viewport: 'width=device-width, initial-scale=1',
}
```

## 🔒 Segurança em Produção

### 1. Headers de Segurança

```javascript
// next.config.js
const nextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ]
  },
}
```

### 2. Validação de Dados

```javascript
// Sempre valide dados do cliente
const validateJobData = (data) => {
  if (!data.title || data.title.length < 3) {
    throw new Error('Título deve ter pelo menos 3 caracteres')
  }
  // Mais validações...
}
```

### 3. Rate Limiting

```javascript
// Para APIs futuras
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // máximo 100 requests por IP
})
```

## 📊 Monitoramento e Analytics

### 1. Vercel Analytics

```bash
npm install @vercel/analytics
```

```javascript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

### 2. Error Tracking

```bash
npm install @sentry/nextjs
```

```javascript
// sentry.client.config.js
import * as Sentry from '@sentry/nextjs'

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
})
```

## 🔄 CI/CD Pipeline

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Build project
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 🧪 Testes em Produção

### 1. Health Check

```javascript
// app/api/health/route.js
export async function GET() {
  return Response.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: process.env.NEXT_PUBLIC_APP_VERSION,
  })
}
```

### 2. Smoke Tests

```bash
# Teste básico após deploy
curl https://your-domain.com/api/health
```

## 📈 Performance Monitoring

### 1. Core Web Vitals

- **LCP** (Largest Contentful Paint) < 2.5s
- **FID** (First Input Delay) < 100ms
- **CLS** (Cumulative Layout Shift) < 0.1

### 2. Lighthouse CI

```yaml
# lighthouse-ci.yml
ci:
  collect:
    url:
      - 'https://your-domain.com'
      - 'https://your-domain.com/jobs'
      - 'https://your-domain.com/teams'
  assert:
    assertions:
      'categories:performance': ['warn', {minScore: 0.9}]
      'categories:accessibility': ['error', {minScore: 0.9}]
```

## 🔧 Troubleshooting

### Problemas Comuns

1. **Build Errors**
   ```bash
   # Limpe o cache
   rm -rf .next
   npm run build
   ```

2. **Hydration Errors**
   - Verifique se há diferenças entre server e client
   - Use `useEffect` para código que depende do browser

3. **Performance Issues**
   - Analise o bundle com `@next/bundle-analyzer`
   - Implemente code splitting
   - Otimize imagens e assets

### Logs e Debugging

```javascript
// Configuração de logs para produção
const logger = {
  info: (message, data) => {
    if (process.env.NODE_ENV === 'production') {
      console.log(JSON.stringify({ level: 'info', message, data }))
    }
  },
  error: (message, error) => {
    console.error(JSON.stringify({ level: 'error', message, error: error.message }))
  }
}
```

## 📞 Suporte Pós-Deploy

### Checklist Pós-Deploy

- [ ] Aplicação carrega corretamente
- [ ] Todas as rotas funcionam
- [ ] Gráficos renderizam
- [ ] Busca global funciona
- [ ] Formulários salvam dados
- [ ] Design responsivo funciona
- [ ] Performance está adequada
- [ ] Não há erros no console

### Contatos de Suporte

- **Desenvolvimento**: [email]
- **DevOps**: [email]
- **Monitoramento**: [dashboard-url]

---

**FORTE** está pronto para produção! 🚀

