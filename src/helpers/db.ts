import fs from 'fs/promises';
import path from 'path';

const dbPath = path.join(process.cwd(), 'src', 'data', 'users.json');

export const getUsers = async () => {
  try {
    const data = await fs.readFile(dbPath, 'utf-8');
    return JSON.parse(data || '[]');
  } catch (error) {
    throw new Error(`Failed to read users DB: ${(error as Error).message}`);
  }
};

export const writeUsers = async (users: any[]) => {
  try {
    await fs.writeFile(dbPath, JSON.stringify(users, null, 2), 'utf-8');
  } catch (error) {
    throw new Error(`Failed to write users DB: ${(error as Error).message}`);
  }
};
