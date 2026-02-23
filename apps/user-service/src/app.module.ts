import { Module } from "@nestjs/common";
import { UserStore } from "user.store";
import { UserGrpcController } from "./user.controller";

@Module({
  imports: [],
  controllers: [UserGrpcController],
  providers: [UserStore],
})
export class AppModule {}
