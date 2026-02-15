import express from "express";

import { createExpressServer } from "routing-controllers";

import { RootController } from "./controllers/RootController.ts";
import { UserController } from "./controllers/UserController.ts";

import { rootRoutes } from "./routes/rootRoutes.ts";
import { userRoutes } from "./routes/userRoutes.ts";

const PORT = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.use("/", rootRoutes);
app.use("/users", userRoutes);

// const app = createExpressServer({
//   controllers: [RootController, UserController],
//   validation: true,
// });

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

