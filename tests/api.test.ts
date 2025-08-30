import { describe, it, expect } from "vitest";
import request from "supertest";
import express from "express";
import cors from "cors";
import productsRouter from "../src/routers/products.router";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/products", productsRouter);

describe("API Tests", () => {
  it("should return a 200 status for health check", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
  });

  it("should return a list of products", async () => {
    const res = await request(app).get("/products");
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
    expect(res.body[0]).toHaveProperty("id");
    expect(res.body[0]).toHaveProperty("name");
    expect(res.body[0]).toHaveProperty("price");
  });

  it("should return a single product by ID", async () => {
    const res = await request(app).get("/products/1");
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty("id", "1");
    expect(res.body).toHaveProperty("name", "Auriculares Pro");
    expect(res.body).toHaveProperty("price", 129.99);
  });

  it("should return 404 for a non-existent product", async () => {
    const res = await request(app).get("/products/999");
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Not found");
  });
});
