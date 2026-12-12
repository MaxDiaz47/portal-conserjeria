import { expect } from "chai";
import request from "supertest";
import sinon from "sinon";
import express from "express";
import limitAttempts from "../../middleware/limitAttempts.js";

describe("limitAttempts Middleware", () => {
  let app, clock;

  beforeEach(() => {
    app = express();
    app.use(limitAttempts);
    app.post("/login", (req, res) => res.sendStatus(401));
    clock = sinon.useFakeTimers();
  });

  afterEach(() => {
    clock.restore();
  });

  it("Debe permitir 5 intentos fallidos dentro de 15 minutos", async () => {
    for (let i = 0; i < 5; i++) {
      const res = await request(app).post("/login");
      expect(res.status).to.equal(401);
    }
  });

  it("Debe bloquear el 6to intento y devolver un estado 429", async () => {
    for (let i = 0; i < 5; i++) {
      await request(app).post("/login");
    }
    const res = await request(app).post("/login");
    expect(res.status).to.equal(429);
    expect(res.text).to.equal(
      "Demasiados intentos de inicio de sesión desde esta IP, intente de nuevo más tarde"
    );
  });

  it("Debe reiniciar el contador después de 15 minutos", async () => {
    for (let i = 0; i < 5; i++) {
      await request(app).post("/login");
    }
    clock.tick(15 * 60 * 1000 + 1);
    const res = await request(app).post("/login");
    expect(res.status).to.equal(401);
  });
});
