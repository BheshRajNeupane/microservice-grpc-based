import { Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { join } from "path";
import { UsersController } from "./user.getway-controller";
import { OrdersController } from "./order.gateway-controller";

const userProtoPath = join(__dirname, "../../../packages/proto/user.proto");
const orderProtoPath = join(__dirname, "../../../packages/proto/order.proto");

@Module({
  imports: [
    ClientsModule.register([
      {
        name: "USER_GRPC",
        transport: Transport.GRPC,
        options: {
          url: "localhost:50051",
          package: "user",
          protoPath: userProtoPath,
          loader: {
            keepCase: true,
            defaults: true,
            oneofs: true,
          },
        },
      },
      {
        name: "ORDER_GRPC",
        transport: Transport.GRPC,
        options: {
          url: "localhost:50052",
          package: "order",
          protoPath: orderProtoPath,
          loader: {
            keepCase: true,
            defaults: true,
            oneofs: true,
          },
        },
      },
    ]),
  ],
  controllers: [UsersController, OrdersController],
})
export class AppModule {}
