import { expect } from "chai";
import request from "supertest";
import express from "express";
import validInfo from "../../middleware/validInfo.js";

describe("Valid Info middleware", () => {
  let app;

  beforeEach(() => {
    app = express();
    app.use(express.json());
    app.use(validInfo);
    app.post("/registerJanitor/register", (req, res) => res.sendStatus(200));
    app.post("/login", (req, res) => res.sendStatus(200));
  });

  it("Debe devolver error 401 si faltan credenciales en /registerJanitor/register", async () => {
    let res = await request(app)
      .post("/registerJanitor/register")
      .send({ email: "", password: "password" });
    expect(res.status).to.equal(401);
    expect(JSON.parse(res.text)).to.equal("Credenciales faltantes");

    res = await request(app)
      .post("/registerJanitor/register")
      .send({ email: "email@email.com", password: "" });
    expect(res.status).to.equal(401);
    expect(JSON.parse(res.text)).to.equal("Credenciales faltantes");

    res = await request(app)
      .post("/registerJanitor/register")
      .send({ email: "", password: "" });
    expect(res.status).to.equal(401);
    expect(JSON.parse(res.text)).to.equal("Credenciales faltantes");
  });

  it("Debe devolver error 401 si el email es inválido en /registerJanitor/register", async () => {
    const res = await request(app)
      .post("/registerJanitor/register")
      .send({ email: "invalid-email", password: "password" });
    expect(res.status).to.equal(401);
    expect(JSON.parse(res.text)).to.equal("Email inválido");
  });

  it("Debe permitir la solicitud con credenciales válidas en /registerJanitor/register", async () => {
    const res = await request(app)
      .post("/registerJanitor/register")
      .send({ email: "test@example.com", password: "password" });
    expect(res.status).to.equal(200);
  });

  it("Debe devolver error 401 si faltan credenciales en /login", async () => {
    let res = await request(app).post("/login").send({ email: "" });
    expect(res.status).to.equal(401);
    expect(JSON.parse(res.text)).to.equal("Credenciales faltantes");

    res = await request(app).post("/login").send({ password: "" });
    expect(res.status).to.equal(401);
    expect(JSON.parse(res.text)).to.equal("Credenciales faltantes");

    res = await request(app).post("/login").send({ email: "", password: "" });
    expect(res.status).to.equal(401);
    expect(JSON.parse(res.text)).to.equal("Credenciales faltantes");
  });

  it("Debe devolver error 401 si el email es inválido en /login", async () => {
    const res = await request(app)
      .post("/login")
      .send({ email: "invalid-email", password: "password" });
    expect(res.status).to.equal(401);
    expect(JSON.parse(res.text)).to.equal("Email inválido");
  });

  it("Debe permitir la solicitud con credenciales válidas en /login", async () => {
    const res = await request(app)
      .post("/login")
      .send({ email: "email@valido.com", password: "wrongpassword" });
    expect(res.status).to.equal(200);
  });
});
