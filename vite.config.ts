# Sager Trading Starter

This package includes:
- `apps/web`: Vite React frontend for Netlify
- `apps/api`: Fastify backend API
- `packages/shared`: shared types for future reuse

## Web
```bash
cd apps/web
npm install
npm run dev
```

## API
```bash
cd apps/api
npm install
cp .env.example .env
npm run dev
```

## Netlify
Deploy `apps/web` with:
- Base directory: `apps/web`
- Build command: `npm run build`
- Publish directory: `dist`

Set `VITE_API_BASE` to your deployed API URL.