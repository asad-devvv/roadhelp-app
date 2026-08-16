// Simple in-memory store. Data resets whenever the server restarts.
// Swap this out for a real database (Postgres, SQLite, etc.) in production.

export const db = {
  users: new Map(), // id -> { id, name, email, phone, passwordHash }
  requests: new Map() // id -> request object
};

export function getUserByEmail(email) {
  for (const user of db.users.values()) {
    if (user.email.toLowerCase() === email.toLowerCase()) return user;
  }
  return null;
}

export function getRequestsForUser(userId) {
  return Array.from(db.requests.values())
    .filter((r) => r.userId === userId)
    .sort((a, b) => b.createdAt - a.createdAt);
}
