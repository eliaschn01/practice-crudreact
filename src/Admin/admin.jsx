import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import "../App.css";
import { useNavigate } from "react-router-dom";
export default function Admin({ users, deleteUser }) {
  const nav = useNavigate();
  const columns = [
    { field: "id", headerName: "ID", width: 150 },
    { field: "firstName", headerName: "First Name", width: 130 },
    { field: "lastName", headerName: "Last Name", width: 130 },
    { field: "email", headerName: "Email", width: 200 },
    { field: "password", headerName: "Password", width: 200 },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      renderCell: (params) => (
        <Button
          variant="outlined"
          color="error"
          onClick={() => deleteUser(params.row.id)}
        >
          Delete
        </Button>
      ),
    },
  ];

  return (
    <>
      <Button
        onClick={() => nav("/")}
        sx={{ position: "absolute", left: 0, top: 15 }}
      >
        <ArrowBackIcon />
      </Button>

      <Paper sx={{ height: 600, width: "100%", margin: "50px auto", boxShadow: "0 8px 14px #000"}}>
        <DataGrid rows={users} columns={columns} pageSizeOptions={[5, 10]} />
      </Paper>
    </>
  );
}
