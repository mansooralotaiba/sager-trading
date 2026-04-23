[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/api/*"
  to = "https://YOUR-API-DOMAIN/:splat"
  status = 200
  force = true