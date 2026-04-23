import Fastify from "fastify";
import cors from "@fastify/cors";
import jwt from "@fastify/jwt";
import sensible from "@fastify/sensible";
import { authRoutes } from "./modules/auth/auth.routes";
import { marketsRoutes } from "./modules/markets/markets.routes";
import { ordersRoutes } from "./modules/orders/orders.routes";

declare module "fastify" {
  interface FastifyInstance {
    authenticate: (req: any, reply: any) => Promise<void>;
  }
}

export async function buildApp() {
  const app = Fastify({ logger: true });

  await app.register(cors, { origin: true });
  await app.register(sensible);
  await app.register(jwt, { secret: process.env.JWT_SECRET || "dev-secret-change-me" });

  app.decorate("authenticate", async function (req: any, reply: any) {
    try {
      await req.jwtVerify();
    } catch {
      reply.unauthorized();
    }
  });

  await app.register(authRoutes);
  await app.register(marketsRoutes);
  await app.register(ordersRoutes);

  app.get("/health", async () => ({ ok: true }));

  return app;
}