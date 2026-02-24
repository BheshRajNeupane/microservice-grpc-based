import {
  Body,
  Controller,
  Get,
  Inject,
  OnModuleInit,
  Param,
  Post,
  Query,
} from "@nestjs/common";
import { ClientGrpc } from "@nestjs/microservices";
import { Observable, firstValueFrom } from "rxjs";

type OrderItem = {
  productId: string;
  quantity: number;
  price: number;
};

type Order = {
  id: string;
  userId: string;
  status: string;
  items: OrderItem[];
  total: number;
  createdAt: string;
};

interface OrderGrpcClient {
  CreateOrder(data: {
    userId: string;
    items: OrderItem[];
    note?: string;
  }): Observable<Order>;
  GetOrder(data: { id: string }): Observable<Order>;
  ListOrders(data: {
    userId?: string;
    page?: number;
    limit?: number;
  }): Observable<{ orders: Order[] }>;
}

@Controller("orders")
export class OrdersController implements OnModuleInit {
  private svc!: OrderGrpcClient;

  constructor(@Inject("ORDER_GRPC") private readonly grpc: ClientGrpc) {}

  onModuleInit() {
    this.svc = this.grpc.getService<OrderGrpcClient>("OrderService");
    console.log("Order gRPC client initialized", this.svc);
  }

  @Post()
  create(@Body() body: { userId: string; items: OrderItem[]; note?: string }) {
    return firstValueFrom(this.svc.CreateOrder(body));
  }

  @Get()
  list(
    @Query("userId") userId?: string,
    @Query("page") page?: string,
    @Query("limit") limit?: string,
  ) {
    return firstValueFrom(
      this.svc.ListOrders({
        userId,
        page: page ? parseInt(page, 10) : undefined,
        limit: limit ? parseInt(limit, 10) : undefined,
      }),
    );
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return firstValueFrom(this.svc.GetOrder({ id }));
  }
}
