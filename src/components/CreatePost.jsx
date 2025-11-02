import React, { useState } from "react";
import { Card, TextField, Button } from "@mui/material";
import api from "../api/api";

export default function CreatePost({ onCreate }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);

  const submit = async () => {
    const payload = { text, imageUrl: image };
    const res = await api.post("/posts", payload);
    setText("");
    setImage(null);
    onCreate(res.data);
  };

  const onFileChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <Card sx={{ p:2, mb:2 }}>
      <TextField fullWidth multiline rows={2} placeholder="What's happening?" value={text} onChange={(e)=>setText(e.target.value)} />
      <input type="file" accept="image/*" onChange={onFileChange} />
      <Button disabled={!text && !image} onClick={submit}>Post</Button>
    </Card>
  );
}
