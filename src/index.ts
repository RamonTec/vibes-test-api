import express from "express";
import cors from "cors";
import productsRouter from "./routers/products.router";
import { setupSwagger } from "./swagger";
import connectDB from "./db";

const app = express();
app.use(cors());
app.use(express.json());
connectDB();
setupSwagger(app);

app.get("/health", (_req, res) => res.status(200));

app.use("/products", productsRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
  console.log(`Swagger documentation available at http://localhost:${PORT}/api-docs`);
});
