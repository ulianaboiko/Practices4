const getPostAsync = async () => {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts?_limit=5"
    );

    if (!response.ok) throw new Error(`Помилка `);

    const posts = await response.json();

    posts.forEach(async (post) => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${post.userId}`
      );
      const user = await response.json();
      const postInfo = {
        title: post.title,
        text: post.body,
        authorName: user.name,
      };
      console.log(postInfo);
    });
  } catch (error) {
    console.log(error);
  }
};
// getPostAsync();

const foo = async () => {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=10"
  );

  if (!response.ok) throw new Error(`Помилка `);

  const posts = await response.json();
  return posts;
};
//   foo().then((posts) => console.log(posts));

document.body.addEventListener("click", async () => {
  const posts = await foo();
  console.log(posts);
});
