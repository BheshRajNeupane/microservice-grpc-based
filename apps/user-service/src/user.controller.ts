import { Controller } from "@nestjs/common";
import { GrpcMethod, RpcException } from "@nestjs/microservices";
import { status } from "@grpc/grpc-js";
import { UserStore } from "../user.store";

@Controller()
export class UserGrpcController {
  constructor(private readonly store: UserStore) {}

  @GrpcMethod("UserService", "CreateUser")
  createUser(data: { name: string; email: string }, metadata: any) {
    console.log("Received CreateUser request with metadata:", metadata);
    return this.store.create(data.name, data.email);
  }

  @GrpcMethod("UserService", "GetUser")
  getUser(data: { id: string }) {
    const user = this.store.get(data.id);
    if (!user)
      throw new RpcException({
        code: status.NOT_FOUND,
        message: "User not found",
      });
    return user;
  }

  @GrpcMethod("UserService", "ListUsers")
  listUsers() {
    console.log("Listing users, current store state:", this.store);
    return { users: this.store.list() };
  }

  @GrpcMethod("UserService", "UpdateUser")
  updateUser(data: { id: string; name?: string; email?: string }) {
    const user = this.store.update(data.id, data.name, data.email);
    if (!user)
      throw new RpcException({
        code: status.NOT_FOUND,
        message: "User not found",
      });
    return user;
  }

  @GrpcMethod("UserService", "DeleteUser")
  deleteUser(data: { id: string }) {
    const existed = this.store.delete(data.id);
    if (!existed)
      throw new RpcException({
        code: status.NOT_FOUND,
        message: "User not found",
      });
    return { success: true };
  }
}
