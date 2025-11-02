import React, { useEffect, useState } from "react";
import api, { setAuthToken } from "../api/api";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import { Button, Container } from "@mui/material";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  useEffect(() => {
    const token = localStorage.getItem("token");
    console.log(token)
    setAuthToken(token);
    load();
  }, []);

  const load = async (p = 1) => {
    const res = await api.get(`/posts?page=${p}&limit=8`);
    if (p === 1) setPosts(res.data.posts);
    else setPosts(prev => [...prev, ...res.data.posts]);
    setTotal(res.data.total);
    setPage(p);
  };

  const handleCreate = (newPost) => {
    // put new post on top
    setPosts(prev => [newPost, ...prev]);
  };

  const handleToggleLike = async (postId,userId) => {
    // optimistic:
    setPosts(prev => prev.map(p => p._id === postId ? ({...p, likes: p.likes.includes(userId) ? p.likes.filter(id => id !== userId) : [...p.likes, userId] }) : p));
    await api.post(`/posts/${postId}/like`);
    // optionally re-sync single post
  };

  return (
    <Container maxWidth="sm">
      <CreatePost onCreate={handleCreate} />
      {posts.map(p => <PostCard key={p._id} post={p} onLike={handleToggleLike} />)}
      {posts.length < total && <Button onClick={() => load(page+1)}>Load more</Button>}
    </Container>
  );
}
