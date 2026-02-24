import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

export type OrderItem = {
  productId: string;
  quantity: number;
  price: number;
};

export type Order = {
  id: string;
  userId: string;
  status: string;
  items: OrderItem[];
  total: number;
  note: string;
  createdAt: string;
};

@Injectable()
export class OrderStore {
  private orders = new Map<string, Order>();

  create(userId: string, items: OrderItem[], note: string = ""): Order {
    const id = randomUUID();
    const total = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    const order: Order = {
      id,
      userId,
      status: "CREATED",
      items,
      total,
      note,
      createdAt: new Date().toISOString(),
    };
    this.orders.set(id, order);
    return order;
  }

  get(id: string): Order | undefined {
    return this.orders.get(id);
  }

  list(): Order[] {
    return [...this.orders.values()];
  }

  listByUserId(userId: string, page: number = 1, limit: number = 10): Order[] {
    const userOrders = [...this.orders.values()].filter(
      (order) => order.userId === userId,
    );
    const start = (page - 1) * limit;
    return userOrders.slice(start, start + limit);
  }

  updateStatus(id: string, status: string): Order | undefined {
    const order = this.orders.get(id);
    if (!order) return undefined;

    const updated = { ...order, status };
    this.orders.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.orders.delete(id);
  }
}
