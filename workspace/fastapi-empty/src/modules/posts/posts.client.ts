class PostsClient {
  private url = "https://jsonplaceholder.typicode.com/posts";
  async getPosts() {
    const response = await fetch(this.url);

    if (!response.ok) {
      throw new Error();
    }
    return response.json();
  }
}

export const postsClient = new PostsClient();
