import { Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import { join } from "path";
import { UsersController } from "./user.getway-controller";

const protoPath = join(__dirname, "../../../packages/proto/user.proto");

@Module({
  imports: [
    ClientsModule.register([
      {
        name: "USER_GRPC",
        transport: Transport.GRPC,
        options: {
          url: "localhost:50051",
          package: "user",
          protoPath,
          loader: {
            keepCase: true,
            defaults: true,
            oneofs: true,
          },
        },
      },
    ]),
  ],
  controllers: [UsersController],
})
export class AppModule {}
