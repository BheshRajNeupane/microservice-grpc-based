import { Module } from "@nestjs/common";
import { OrderStore } from "order.store";
import { OrderGrpcController } from "./order.controller";

@Module({
  imports: [],
  controllers: [OrderGrpcController],
  providers: [OrderStore],
})
export class AppModule {}
