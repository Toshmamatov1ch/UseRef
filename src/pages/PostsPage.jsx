import React, { useEffect } from "react";
import { useState } from "react";
import PostsCard from "../components/PostsCard";
import { NavLink } from "react-router-dom";
import Navbar from "../components/Navbar";

function PostsPage({ post }) {
  let [posts, setPosts] = useState([]);
  console.log(posts);

  useEffect(() => {
    async function getPost() {
      try {
        let respone = await fetch("https://jsonbek.uz/api/posts?style=comedy");
        if (!respone.ok) {
          throw new Error("Hatolik");
        }

        let data = await respone.json();
        setPosts(data);
      } catch (error) {
        console.log(error);
      }
    }

    getPost();
  }, []);

  return (
    <div>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostsCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

export default PostsPage;
