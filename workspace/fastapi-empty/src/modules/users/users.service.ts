import type { CreateUser, UpdateUser } from "./users.models";

class UsersService {
  private exampleUsers = [
    {
      id: "1",
      name: "John",
    },
    {
      id: "2",
      name: "Josh",
    },
  ];

  private lastID = 2;

  getAllUsers() {
    return {
      users: this.exampleUsers,
    };
  }

  getUserById(userId: string) {
    return this.exampleUsers.find((user) => user.id === userId) ?? null;
  }

  createUser(newUser: CreateUser) {
    this.lastID += 1;
    const newID = this.lastID;
    const newCreatedUser = {
      id: newID.toString(),
      name: newUser.name,
    };
    console.log(newCreatedUser);
    this.exampleUsers.push(newCreatedUser);

    return newCreatedUser;
  }

  updateUser(userId: string, newData: UpdateUser) {
    const index = this.exampleUsers.findIndex((user) => user.id === userId);

    if (index === -1) return null;

    this.exampleUsers[index] = { ...this.exampleUsers[index], ...newData };
    return this.exampleUsers[index];
  }

  deleteUser(userId: string) {
    const index = this.exampleUsers.findIndex((user) => user.id === userId);

    if (index === -1) return false;

    this.exampleUsers.splice(index, 1);

    return true;
  }
}

export const usersService = new UsersService();
