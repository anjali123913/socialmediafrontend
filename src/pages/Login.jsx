import React, { useState } from "react";
import { Container, Box, TextField, Button, Typography, Paper } from "@mui/material";
import api, { setAuthToken } from "../api/api";
import { saveAuth } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.email || !form.password) return setError("All fields required!");
    try {
      setLoading(true);
      const res = await api.post("/auth/login", form);
      saveAuth(res.data.token, res.data.user);
      setAuthToken(res.data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="xs">
      <Paper elevation={3} sx={{ p: 3, mt: 6 }}>
        <Typography variant="h5" align="center" gutterBottom>Login</Typography>

        <TextField fullWidth label="Email" name="email" type="email" value={form.email} onChange={handleChange} margin="normal" />
        <TextField fullWidth label="Password" name="password" type="password" value={form.password} onChange={handleChange} margin="normal" />

        {error && <Typography color="error" sx={{ mt: 1 }}>{error}</Typography>}

        <Button
          fullWidth
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </Button>

        <Button onClick={() => navigate("/signup")} fullWidth sx={{ mt: 1 }}>
          Don't have an account? Signup
        </Button>
      </Paper>
    </Container>
  );
};

export default Login;
