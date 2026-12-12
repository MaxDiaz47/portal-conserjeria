import * as chai from "chai";
import supertest from "supertest";
import crypto from "crypto";
import express from "express";
import bodyParser from "body-parser";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import path from "path";
import jwtAuthAdmin from "../../routes/jwtAuthAdmin.js";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });
const expect = chai.expect;
const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const app = express();

app.use(bodyParser.json());
app.use("/jwtAuthAdmin", jwtAuthAdmin);

describe("jwtAuthAdmin", () => {
  before(async () => {
    const salt = "asdm$3/dñs";
    const saltedPassword = salt + "password";
    const firstHash = crypto
      .createHash("sha512")
      .update(saltedPassword)
      .digest()
      .toString("hex");

    const secondHash = crypto
      .createHash("sha512")
      .update(firstHash)
      .digest()
      .toString("hex");

    await supabase.from("admin").insert({
      email: "loginadmin@example.com",
      password: secondHash,
      salt: "asdm$3/dñs",
    });
  });

  describe("Inicio de sesión", () => {
    it("Debe iniciar sesión el administrador", async () => {
      const res = await supertest(app).post("/jwtAuthAdmin/login").send({
        email: "loginadmin@example.com",
        password: "password",
      });
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("token");
    });

    it("Debe verificar si está autenticado", async () => {
      let res = await supertest(app).post("/jwtAuthAdmin/login").send({
        email: "loginadmin@example.com",
        password: "password",
      });
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("token");

      const token = res.body.token;

      res = await supertest(app)
        .post("/jwtAuthAdmin/is-verify")
        .set("token", token);

      expect(res.status).to.equal(200);
      expect(res.body).to.have.equal(true);
    });
  });

  it("Debe registrar un al administrador", async () => {
    const res = await supertest(app).post("/jwtAuthAdmin/register").send({
      email: "admin@example.com",
      password: "password",
    });
    expect(res.status).to.equal(200);
    expect(res.body).to.equal("Admin creado correctamente");
  });

  after(async () => {
    await supabase.from("admin").delete().eq("email", "loginadmin@example.com");
    await supabase.from("admin").delete().eq("email", "admin@example.com");
  });
});
