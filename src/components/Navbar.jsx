import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { getUser, logout } from "../utils/auth";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const user = getUser();
  const navigate = useNavigate();

  return (
    <AppBar position="static" color="primary">
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" sx={{ cursor: "pointer" }} onClick={() => navigate("/")}>
          Mini Social
        </Typography>

        {user ? (
          <div>
            <Typography variant="body1" sx={{ mr: 2, display: "inline" }}>
              {user.name}
            </Typography>
            <Button color="inherit" onClick={logout}>Logout</Button>
          </div>
        ) : (
          <div>
            <Button color="inherit" onClick={() => navigate("/login")}>Login</Button>
            <Button color="inherit" onClick={() => navigate("/signup")}>Signup</Button>
          </div>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
