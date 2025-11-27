//Its for testing transaction routes thorugh jest 
import { expect } from "chai";
import request from "supertest";
import app from "../app.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
describe("Transaction Routes", () => {
  let token;
  let userId;

  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI);
    await request(app).post("/api/auth/register").send({ username: "testuser12", password: "password123" });
    const loginRes = await request(app)
      .post("/api/auth/login")
      .send({ username: "testuser12", password: "password123" });

    token = loginRes.body.token;
    userId = jwt.decode(token).id;
  });

  it("should get all transactions", async () => {
    const res = await request(app)
      .get("/api/transactions")
      .set("Authorization", `Bearer ${token}`);
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array");
  });

  it("should create a transaction when authorized", async () => {
    const res = await request(app)
      .post("/api/transactions")
      .set("Authorization", `Bearer ${token}`)
      .send({ amount: 100, type: "credit" });

    expect(res.status).to.equal(201);
    expect(res.body).to.have.property("_id");
    expect(res.body.amount).to.equal(100);
  });

  it("should fail to create a transaction without token", async () => {
    const res = await request(app)
      .post("/api/transactions")
      .send({ amount: 100, type: "credit" });   

    expect(res.status).to.equal(401);
    expect(res.body.message).to.equal("No token provided");
  });
});

