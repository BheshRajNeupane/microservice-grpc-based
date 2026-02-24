import {
  Body,
  Controller,
  Delete,
  Get,
  Inject,
  OnModuleInit,
  Param,
  Patch,
  Post,
} from "@nestjs/common";
import { ClientGrpc } from "@nestjs/microservices";
import { Observable, firstValueFrom } from "rxjs";

type User = { id: string; name: string; email: string };

interface UserGrpcClient {
  CreateUser(data: { name: string; email: string }): Observable<User>;
  GetUser(data: { id: string }): Observable<User>;
  ListUsers(data: {}): Observable<{ users: User[] }>;
  UpdateUser(data: {
    id: string;
    name?: string;
    email?: string;
  }): Observable<User>;
  DeleteUser(data: { id: string }): Observable<{ success: boolean }>;
}

@Controller("users")
export class UsersController implements OnModuleInit {
  private svc!: UserGrpcClient;

  constructor(@Inject("USER_GRPC") private readonly grpc: ClientGrpc) {}

  onModuleInit() {
    this.svc = this.grpc.getService<UserGrpcClient>("UserService");
    console.log("User gRPC client initialized", this.svc);
  }

  @Post()
  create(@Body() body: { name: string; email: string }) {
    return firstValueFrom(this.svc.CreateUser(body));
  }

  @Get()
  list() {
    return firstValueFrom(this.svc.ListUsers({}));
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return firstValueFrom(this.svc.GetUser({ id }));
  }

  @Patch(":id")
  update(
    @Param("id") id: string,
    @Body() body: { name?: string; email?: string },
  ) {
    return firstValueFrom(this.svc.UpdateUser({ id, ...body }));
  }

  @Delete(":id")
  remove(@Param("id") id: string) {
    return firstValueFrom(this.svc.DeleteUser({ id }));
  }
}
