import type { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { postsService } from "./posts.service";

const PATH = "/posts";
export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export const postsRoutes: FastifyPluginAsyncZod = async (app) => {
  const mapPosts = (response: any) => {
    if (!(response instanceof Array)) return [] as Array<Post>;

    const result = response.map((item) => {
      return {
        id: item.id,
        userId: item.userId,
        title: item.title,
        body: item.body,
      } as Post;
    });

    return result;
  };

  app.get<{
    Querystring: { userId: number; search: string; sort: "desc" | "asc" };
  }>(PATH, async (req, reply) => {
    const { userId, search, sort } = req.query;
    try {
      const posts = await postsService.getPosts(userId, search, sort);
      return mapPosts(posts);
    } catch (e) {
      return reply.code(502).send({ message: "External API Error" });
    }
  });
};
