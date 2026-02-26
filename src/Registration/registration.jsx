import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import "../App.css";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Register({ addUser }) {
  const nav = useNavigate();
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (fname && lname && email && password) {
      // Send the user data to parent (App)
      addUser({
        id: Date.now(), // unique id required for DataGrid
        firstName: fname, // match Admin column
        lastName: lname,
        email,
        password,
      });
      // Reset the form
      setEmail("");
      setPassword("");
      setFname("");
      setLname("");
    }
  };

  return (
    <>
      <div className="form-register">
        <h3>Account Registration</h3>
        <Button
          sx={{ position: "absolute", left: 15, top: 15 }}
          onClick={() => nav("/")}
        >
          <ArrowBackIcon />
        </Button>
        <TextField
          id="fname"
          type="text"
          label="First Name"
          value={fname}
          onChange={(e) => setFname(e.target.value)}
          sx={{ width: 280, position: "absolute", left: 80, top: 70 }}
        />
        <TextField
          id="lname"
          label="Last Name"
          type="text"
          variant="outlined"
          value={lname}
          onChange={(e) => setLname(e.target.value)}
          sx={{ width: 280, position: "absolute", right: 90, top: 70 }}
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          variant="outlined"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ width: 280, position: "absolute", left: 80, bottom: 180 }}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          variant="outlined"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ width: 280, position: "absolute", right: 90, bottom: 180 }}
        />

        <Button
          variant="contained"
          onClick={handleRegister}
          sx={{
            width: 300,
            marginTop: 12,
            position: "absolute",
            right: 250,
            bottom: 60,
          }}
        >
          Register
        </Button>
      </div>
    </>
  );
}

export default Register;
