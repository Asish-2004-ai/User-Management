import React, { useEffect, useState } from 'react';
import {
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  CircularProgress,
  Typography,
  IconButton,
  Stack,
  Box,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { fetchUsers } from '../api/users';
import type { User } from '../types/User';
import { useNavigate } from 'react-router-dom';
import { deleteUser } from '../api/users';
import { Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import Button from '@mui/material/Button';
import { useLocation } from 'react-router-dom';

const Home: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const location = useLocation();


  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchUsers()
      .then((data) => {
        if (!mounted) return;
        setUsers(data);
        setError(null);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err?.message ?? 'Failed to fetch users');
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <Stack alignItems="center" mt={6}>
        <CircularProgress />
      </Stack>
    );
  }

  if (error) {
    return (
      <Box mt={4}>
        <Typography color="error">Error: {error}</Typography>
      </Box>
    );
  }

  return (
    <Paper>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((u) => (
            <TableRow key={u.id}>
              <TableCell>{u.name}</TableCell>
              <TableCell>{u.email}</TableCell>
              <TableCell>{u.phone}</TableCell>
              <TableCell align="center">
                {/* Edit navigates to detail/edit page (to be implemented) */}
                <IconButton aria-label="edit" onClick={() => navigate(`/users/${u.id}/edit`)}>
                  <EditIcon />
                </IconButton>

                {/* Delete will be implemented in a later step */}
                <IconButton aria-label="delete" onClick={() => setDeleteId(u.id ?? null)}>
                  <DeleteIcon />
                </IconButton>

              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Dialog open={!!deleteId} onClose={() => setDeleteId(null)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>Are you sure you want to delete this user?</DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteId(null)}>Cancel</Button>
          <Button
            color="error"
            onClick={async () => {
              if (deleteId) {
                await deleteUser(deleteId);
                setUsers((prev) => prev.filter((u) => u.id !== deleteId));
                setDeleteId(null);
              }
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {users.length === 0 && (
        <Box p={2}>
          <Typography>No users found.</Typography>
        </Box>
      )}
    </Paper>
  );
};

export default Home;
