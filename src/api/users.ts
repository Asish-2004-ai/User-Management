import axios from 'axios';
import type { User } from '../types/User';

const api = axios.create({
  baseURL:'https://jsonplaceholder.typicode.com',
});

export async function fetchUsers(): Promise<User[]> {
  const resp = await api.get<User[]>('/users');
  return resp.data;
}

export async function fetchUser(id: number): Promise<User> {
  const resp = await api.get<User>(`/users/${id}`);
  return resp.data;
}

export async function createUser(data: User): Promise<User> {
  const resp = await api.post<User>('/users', data);
  return resp.data;
}

export async function updateUser(id: number, data: User): Promise<User> {
  const resp = await api.put<User>(`/users/${id}`, data);
  return resp.data;
}

export async function deleteUser(id: number): Promise<void> {
  await api.delete(`/users/${id}`);
}
