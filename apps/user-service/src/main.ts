import { NestFactory } from "@nestjs/core";
import { MicroserviceOptions, Transport } from "@nestjs/microservices";
import { join } from "path";
import { AppModule } from "./app.module";

async function bootstrap() {
  // IMPORTANT: this path matches your tree: apps/packages/proto/user.proto
  const protoPath = join(__dirname, "../../../packages/proto/user.proto");

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        url: "0.0.0.0:50051",
        package: "user",
        protoPath,
        loader: {
          keepCase: true,
          defaults: true,
          oneofs: true,
        },
      },
    },
  );

  await app.listen();
}
bootstrap();
