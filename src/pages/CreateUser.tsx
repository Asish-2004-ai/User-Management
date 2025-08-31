// src/pages/CreateUser.tsx
import React, { useState } from 'react';
import { TextField, Button, Paper, Stack, Typography } from '@mui/material';
import { createUser } from '../api/users';
import { useNavigate } from 'react-router-dom';
import type { User } from '../types/User';

const CreateUser: React.FC = () => {
  const [form, setForm] = useState<User>({ name: '', email: '', phone: '' });
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createUser(form);
    navigate('/');
  };

  return (
    <Paper sx={{ p: 3, maxWidth: 400 }}>
      <Typography variant="h6" gutterBottom>
        Create User
      </Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <TextField
            label="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />

          <Button type="submit" variant="contained">
            Save
          </Button>
        </Stack>
      </form>
    </Paper>
  );
};

export default CreateUser;
