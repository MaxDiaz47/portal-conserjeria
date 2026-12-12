import * as chai from "chai";
import supertest from "supertest";
import express from "express";
import bodyParser from "body-parser";
import isVerify from "../../utils/isVerify.js";

const expect = chai.expect;

const app = express();
app.use(bodyParser.json());
app.post("/is-verify", isVerify);

describe("isVerify", () => {
  it("Devuelve un mensaje de exito 200.json(true)", async () => {
    const res = await supertest(app)
      .post("/is-verify")
      .send({});

    expect(res.status).to.equal(200);
    expect(res.body).to.equal(true);
  });

  it("Devuelve un error del servidor 500 y mensaje 'Server error'", async () => {
    const res = await supertest(app)
      .post("/is-verify")
      .send({ forceError: true });

    expect(res.status).to.equal(500);
    expect(res.text).to.equal("Server error");
  });
});