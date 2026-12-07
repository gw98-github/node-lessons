import Fastify from "fastify";
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from "fastify-type-provider-zod";
import { userRoutes } from "./modules/users/users.routes";
import { appRoutes } from "./routes/index";
import { externalUsersRoutes } from "./modules/external-users/external-users.routes";
import { postsRoutes } from "./modules/posts/posts.routes";
import { charactersRoutes } from "./modules/characters/characters.routes";

export async function buildApp() {
  const app = Fastify({
    logger: true,
  }).withTypeProvider<ZodTypeProvider>();

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(charactersRoutes);
  await app.register(postsRoutes);
  await app.register(externalUsersRoutes);
  await app.register(appRoutes);
  await app.register(userRoutes);

  return app;
}
