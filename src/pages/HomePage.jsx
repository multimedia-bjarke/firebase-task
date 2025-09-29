import { useState, useEffect } from "react";
import PostCard from "../components/postCard";
export default function HomePage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function getPosts() {
      const url =
        "https://fir-opgave-29-09-25-default-rtdb.europe-west1.firebasedatabase.app/posts.json";
      const response = await fetch(url);
      const data = await response.json();

      // Fra objekt til array
      const postsArray = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));

      {
        /*Spread operator forklaring:** `...data[key]` tager alle properties fra post objektet og "spreder" dem ind i det*/
      }

      console.log("Posts array:", postsArray);
      setPosts(postsArray);
    }
    getPosts();
  }, []);

  return (
    <section className="page">
      <h1>Posts kommer her</h1>
      <section className="grid">
        {posts.map((post) => (
          <PostCard post={post} key={post.id} />
        ))}
      </section>
    </section>
  );
}
