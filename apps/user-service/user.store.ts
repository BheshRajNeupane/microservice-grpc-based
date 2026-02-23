import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

export type User = { id: string; name: string; email: string };

@Injectable()
export class UserStore {
  private users = new Map<string, User>();

  create(name: string, email: string): User {
    const id = randomUUID();
    const user = { id, name, email };
    this.users.set(id, user);
    return user;
  }

  get(id: string): User | undefined {
    return this.users.get(id);
  }

  list(): User[] {
    return [...this.users.values()];
  }

  update(id: string, name?: string, email?: string): User | undefined {
    const user = this.users.get(id);
    if (!user) return undefined;

    const updated = {
      ...user,
      name: name !== undefined && name !== "" ? name : user.name,
      email: email !== undefined && email !== "" ? email : user.email,
    };
    this.users.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.users.delete(id);
  }
}
