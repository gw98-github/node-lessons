import type { SortableField } from "./characters.model";
import type { FastifyInstance } from "fastify";
import { charactersService } from "./characters.service";
import { ExternalApiError } from "../../errors/errors";

const PATH = "/characters";

export const charactersRoutes = (app: FastifyInstance) => {
  app.get<{ Querystring: { limit?: string; by?: string; desc?: string } }>(
    PATH,
    async (req, reply) => {
      const limit = Number(req.query.limit ?? 20);
      const by = req.query.by ?? "episodesCount";

      if (!Number.isInteger(limit) || limit < 1) {
        return reply.code(400).send({
          message: "Limit must be a positive integer",
        });
      }

      if (!["id", "name", "episodesCount"].includes(by)) {
        return reply.code(400).send({
          message: "By is invalid",
        });
      }

      if (
        req.query.desc !== undefined &&
        !["true", "false"].includes(req.query.desc)
      ) {
        return reply.code(400).send({
          message: "Desc must be true or false",
        });
      }

      try {
        return await charactersService.getCharacters(
          limit,
          by as SortableField,
          req.query.desc !== "false",
        );
      } catch (e) {
        if (e instanceof ExternalApiError) {
          return reply.code(502).send({
            message: e.message,
          });
        }

        req.log.error(e);

        return reply.code(500).send({
          message: "Internal Server Error",
        });
      }
    },
  );
};
