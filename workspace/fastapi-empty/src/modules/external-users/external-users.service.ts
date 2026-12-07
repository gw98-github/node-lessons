import { externalUsersClient } from "./external-users.client";

class ExternalUsersService {
  async getUsers() {
    return await externalUsersClient.getUsers();
  }
}

export const externalUsersService = new ExternalUsersService();
