import { postsClient } from "./posts.client";
import { Post } from "./posts.routes";

class PostsService {
  async getPosts(userId?: number, search?: string, sort?: "asc" | "desc") {
    let posts: Array<Post> = await postsClient.getPosts();
    if (userId && userId > 0) {
      posts = posts.filter((post) => post.userId === userId);
    }

    if (search) {
      const searchValue = search.trim();
      posts = posts.filter((post) =>
        post.title.toLowerCase().includes(searchValue.toLowerCase()),
      );
    }

    if (sort) {
      if (sort === "asc") posts = posts.sort((a, b) => a.id - b.id);
      if (sort === "desc") posts = posts.sort((a, b) => b.id - a.id);
    }

    return posts;
  }
}

export const postsService = new PostsService();
