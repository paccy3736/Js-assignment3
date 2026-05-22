import { fetchPosts } from "./api.js";
import saveToLocal from "./storage.js";

async function initApp() {
  const posts = await fetchPosts();
  const top5 = posts.slice(0, 5);

  top5.forEach((post, index) => {
    console.log(`Post number: ${index + 1}`);
    console.log(`Title: ${post.title}`);
    console.log(`Body: ${post.body}`);
    console.log("---");
  });

  await saveToLocal(top5);
}

initApp();
