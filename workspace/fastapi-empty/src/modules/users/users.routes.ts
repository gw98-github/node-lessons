import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { z } from "zod";
import { CreateUserSchema, UpdateUserSchema } from "./users.models";
import { usersService } from "./users.service";

const USERS_PATH = "/users";

export const userRoutes: FastifyPluginAsyncZod = async (app) => {
  app.get(USERS_PATH, () => usersService.getAllUsers());

  app.get(
    `${USERS_PATH}/:id`,
    {
      schema: {
        params: z.object({
          id: z.string().min(1),
        }),
      },
    },
    (req, reply) => {
      const user = usersService.getUserById(req.params.id);

      if (!user) {
        return reply.code(404).send({
          message: "User not found",
        });
      }

      return user;
    },
  );

  app.post(
    USERS_PATH,
    {
      schema: {
        body: CreateUserSchema,
      },
    },
    (req, reply) => {
      const user = usersService.createUser(req.body);
      return reply.status(201).send(user);
    },
  );

  app.patch(
    `${USERS_PATH}/:id`,
    {
      schema: {
        params: z.object({
          id: z.string().min(1),
        }),
        body: UpdateUserSchema,
      },
    },
    (req, reply) => {
      const userId = req.params.id;

      const updatedUser = usersService.updateUser(userId, req.body);
      if (!updatedUser)
        return reply.status(404).send({ message: "User not found." });

      return reply.status(200).send({ user: updatedUser });
    },
  );

  app.delete(
    `${USERS_PATH}/:id`,
    {
      schema: {
        params: z.object({
          id: z.string().min(1),
        }),
      },
    },
    (req, reply) => {
      const userId = req.params.id;

      const updatedUser = usersService.deleteUser(userId);
      if (!updatedUser)
        return reply.status(404).send({ message: "User not found." });

      return reply.status(204).send();
    },
  );
};
