import { FastifyInstance } from "fastify";
import { externalUsersService } from "./external-users.service";

const EXTERNAL_USERS_PATH = "/external";

export const externalUsersRoutes = (app: FastifyInstance) => {
  app.get(EXTERNAL_USERS_PATH, async (req, reply) => {
    let result;
    try {
      result = await externalUsersService.getUsers();
      return reply.send(result);
    } catch (e) {
      if (e instanceof Error) {
        return reply.code(502).send({
          message: e.message,
        });
      }

      return reply.code(500).send({
        message: "Unknown error",
      });
    }
  });
};
