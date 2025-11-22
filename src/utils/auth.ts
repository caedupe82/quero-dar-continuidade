
import { get, set } from './storage';

export type Role = 'user' | 'admin';
export type User = { id: string; name: string; email: string; role: Role; picks?: number[]; createdAt: string };
export type Session = { userId: string } | null;

const USERS_KEY = 'bc_users';
const SESSION_KEY = 'bc_session';

export function seedAdmin() {
  const users = get<User[]>(USERS_KEY, []);
  if (!users.find(u => u.email === 'admin@bolao.club')) {
    users.push({ id: crypto.randomUUID(), name: 'Administrador', email: 'admin@bolao.club', role: 'admin', createdAt: new Date().toISOString() });
    set(USERS_KEY, users);
  }
}

export function register(name: string, email: string, password: string) {
  const users = get<User[]>(USERS_KEY, []);
  if (users.find(u => u.email === email)) throw new Error('E-mail já cadastrado.');
  const user: User = { id: crypto.randomUUID(), name, email, role: 'user', createdAt: new Date().toISOString() };
  users.push(user);
  set(USERS_KEY, users);
  set(SESSION_KEY, { userId: user.id });
  return user;
}

export function login(email: string, password: string) {
  const users = get<User[]>(USERS_KEY, []);
  const user = users.find(u => u.email === email);
  if (!user) throw new Error('Credenciais inválidas.');
  set(SESSION_KEY, { userId: user.id });
  return user;
}

export function logout() { set(SESSION_KEY, null); }
export function currentUser(): User | null {
  const session = get<Session>(SESSION_KEY, null);
  if (!session) return null;
  const users = get<User[]>(USERS_KEY, []);
  return users.find(u => u.id === session.userId) ?? null;
}
export function updateUser(user: User) {
  const users = get<User[]>(USERS_KEY, []);
  const idx = users.findIndex(u => u.id === user.id);
  if (idx >= 0) { users[idx] = user; set(USERS_KEY, users); }
}
export function allUsers() { return get<User[]>(USERS_KEY, []); }
