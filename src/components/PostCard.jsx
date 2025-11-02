// import React, { useState } from "react";
// import { Card, CardHeader, CardContent, CardActions, IconButton, Typography, TextField, Button } from "@mui/material";
// import FavoriteIcon from '@mui/icons-material/Favorite';
// import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
// import api from "../api/api";

// export default function PostCard({ post, onLike, onComment }) {
//   const user = JSON.parse(localStorage.getItem("user") || "{}");

//   const [commentText, setCommentText] = useState("");

//   const handleLike = async () => {
//     await onLike(post._id,user._id);
//   };

//   const submitComment = async () => {
//     if (!commentText) return;
//     // optimistic comment UI
//     await api.post(`/posts/${post._id}/comment`, { text: commentText });
//     setCommentText("");
//     alert("comment")
//     // ideally re-fetch or update parent state
//   };

//   return (
//     <Card sx={{ mb:2 }}>
//       <CardHeader title={post.authorName} subheader={new Date(post.createdAt).toLocaleString()} />
//       <CardContent>
//         {post.text && <Typography>{post.text}</Typography>}
//         {post.imageUrl && <img src={post.imageUrl} alt="post" style={{ width: "100%", maxHeight: 400, objectFit: "cover" }} />}
//       </CardContent>
//       <CardActions>
//         <IconButton onClick={handleLike}><FavoriteIcon /></IconButton>
//         <Typography>{post.likes?.length || 0}</Typography>
//         <IconButton><ChatBubbleOutlineIcon /></IconButton>
//         <Typography>{post.comments?.length || 0}</Typography>
//       </CardActions>
//       <CardContent>
//         <TextField value={commentText} onChange={e=>setCommentText(e.target.value)} placeholder="Write a comment..." fullWidth />
//         <Button onClick={submitComment} disabled={!commentText}>Comment</Button>
//       </CardContent>
//     </Card>
//   );
// }





import React, { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  IconButton,
  Typography,
  TextField,
  Button,
  Avatar,
  Divider,
  Box,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import api from "../api/api";

export default function PostCard({ post, onLike }) {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);

  // 🔹 Fetch all comments of this post
  const fetchComments = async () => {
    try {
      const res = await api.get(`/posts/${post._id}/comments`);
      setComments(res.data.comments);
    } catch (err) {
      console.error("Error fetching comments:", err);
    }
  };

  // 🔹 Like post
  const handleLike = async () => {
    await onLike(post._id, user._id);
  };

  // 🔹 Submit a new comment
  const submitComment = async () => {
    if (!commentText.trim()) return;
    try {
      await api.post(`/posts/${post._id}/comment`, { text: commentText });
      setCommentText("");
      fetchComments(); // refresh comments
    } catch (err) {
      console.error("Comment failed:", err);
    }
  };

  // 🔹 Toggle comments visibility
  const toggleComments = () => {
    if (!showComments) fetchComments();
    setShowComments(!showComments);
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardHeader
        avatar={<Avatar>{post.authorName?.[0]}</Avatar>}
        title={post.authorName}
        subheader={new Date(post.createdAt).toLocaleString()}
      />
      <CardContent>
        {post.text && <Typography sx={{ mb: 1 }}>{post.text}</Typography>}
        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt="post"
            style={{ width: "100%", borderRadius: "8px", maxHeight: 400, objectFit: "cover" }}
          />
        )}
      </CardContent>

      <CardActions>
        <IconButton onClick={handleLike}>
          <FavoriteIcon color={post.likes?.includes(user._id) ? "error" : "inherit"} />
        </IconButton>
        <Typography>{post.likes?.length || 0}</Typography>

        <IconButton onClick={toggleComments}>
          <ChatBubbleOutlineIcon />
        </IconButton>
        <Typography>{post.comments?.length || 0}</Typography>
      </CardActions>

      {showComments && (
        <CardContent>
          <Divider sx={{ mb: 1 }} />
          <Typography variant="subtitle2" gutterBottom>Comments</Typography>

          {comments.length === 0 && (
            <Typography color="text.secondary" sx={{ mb: 1 }}>
              No comments yet. Be the first to comment!
            </Typography>
          )}

          {comments.map((c, idx) => (
            <Box key={idx} sx={{ mb: 1 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {c.userName}
              </Typography>
              <Typography variant="body2">{c.text}</Typography>
              <Typography variant="caption" color="text.secondary">
                {new Date(c.createdAt).toLocaleString()}
              </Typography>
              <Divider sx={{ mt: 0.5, mb: 0.5 }} />
            </Box>
          ))}

          <TextField
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write a comment..."
            fullWidth
            size="small"
            sx={{ mt: 1 }}
          />
          <Button
            onClick={submitComment}
            disabled={!commentText.trim()}
            sx={{ mt: 1 }}
            variant="contained"
          >
            Comment
          </Button>
        </CardContent>
      )}
    </Card>
  );
}
