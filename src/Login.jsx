import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "./App.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const nav = useNavigate();
  return (
    <>
      <Button
        variant="contained"
        sx={{ position: "absolute", right: 45, top: 15 }}
        onClick={()=>nav("/admin")}
      >
        Admin
      </Button>
      <div className="form">
        <h3>Account Login</h3>
        <TextField
          id="email"
          label="Email"
          sx={{ width: 300, position: "absolute", right: 98, top: 80 }}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          variant="outlined"
          sx={{
            width: 300,
            marginTop: 12,
            position: "absolute",
            right: 98,
            bottom: 180,
          }}
        />
        <Button
          variant="contained"
          sx={{
            width: 300,
            marginTop: 12,
            position: "absolute",
            right: 98,
            bottom: 120,
          }}
        >
          Login
        </Button>
        <Button
          variant="contained"
          sx={{
            width: 300,
            marginTop: 12,
            position: "absolute",
            right: 98,
            bottom: 70,
          }}
          onClick={() => nav("/register")}
        >
          Register
        </Button>
      </div>
    </>
  );
}

export default Login;
