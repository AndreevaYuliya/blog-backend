import "reflect-metadata";
import { JsonController, Get } from "routing-controllers";

@JsonController()
export class RootController {
  @Get("/")
  getAuthor() {
    return {
      author: "Yuliia",
    };
  }
}

