import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";

const EXAMPLE_RESPONSE = {
  message: "API Works!",
};

export async function appRoutes(app: FastifyInstance) {
  app.get("/health", async (_req: FastifyRequest, reply: FastifyReply) => {
    return reply.send(EXAMPLE_RESPONSE);
  });

  app.get("/healthv2", async () => EXAMPLE_RESPONSE);
}
