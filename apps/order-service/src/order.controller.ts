import { Controller } from "@nestjs/common";
import { GrpcMethod, RpcException } from "@nestjs/microservices";
import { status } from "@grpc/grpc-js";
import { OrderStore, OrderItem } from "../order.store";

@Controller()
export class OrderGrpcController {
  constructor(private readonly store: OrderStore) {}

  @GrpcMethod("OrderService", "CreateOrder")
  createOrder(data: { userId: string; items: OrderItem[]; note?: string }) {
    console.log("Received CreateOrder request:", data);
    return this.store.create(data.userId, data.items ?? [], data.note ?? "");
  }

  @GrpcMethod("OrderService", "GetOrder")
  getOrder(data: { id: string }) {
    const order = this.store.get(data.id);
    if (!order)
      throw new RpcException({
        code: status.NOT_FOUND,
        message: "Order not found",
      });
    return order;
  }

  @GrpcMethod("OrderService", "ListOrders")
  listOrders(data: { userId?: string; page?: number; limit?: number }) {
    console.log("Listing orders, request:", data);
    if (data.userId) {
      return {
        orders: this.store.listByUserId(
          data.userId,
          data.page ?? 1,
          data.limit ?? 10,
        ),
      };
    }
    return { orders: this.store.list() };
  }
}
