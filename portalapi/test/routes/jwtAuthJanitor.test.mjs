import * as chai from "chai";
import supertest from "supertest";
import crypto from "crypto";
import express from "express";
import bodyParser from "body-parser";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import path from "path";
import jwtAuthJanitor from "../../routes/jwtAuthJanitor.js";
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
app.use("/jwtAuthJanitor", jwtAuthJanitor);

describe("jwtAuthJanitor", () => {
  let janitorId;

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

    const { data, error } = await supabase
      .from("janitor")
      .insert({
        username: "test@example.com",
        email: "loginjanitor@example.com",
        password: secondHash,
        salt: "asdm$3/dñs",
        firstname: "test",
        lastnames: "test",
        building_id: "0c6b35d8-8fb3-433a-81aa-9ce25b551453",
      })
      .select("id");

    if (error) {
      throw new Error(`Error inserting janitor: ${error.message}`);
    }

    janitorId = data[0].id;
  });

  describe("Inicio de sesión", () => {
    it("Debe iniciar sesión el conserje", async () => {
      const res = await supertest(app).post("/jwtAuthJanitor/login").send({
        email: "loginjanitor@example.com",
        password: "password",
      });
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("token");
    });

    it("Debe verificar si está autenticado", async () => {
      let res = await supertest(app).post("/jwtAuthJanitor/login").send({
        email: "loginjanitor@example.com",
        password: "password",
      });
      expect(res.status).to.equal(200);
      expect(res.body).to.have.property("token");

      const token = res.body.token;

      res = await supertest(app)
        .post("/jwtAuthJanitor/is-verify")
        .set("token", token);
      expect(res.status).to.equal(200);
      expect(res.body).to.have.equal(true);
    });
  });

  after(async () => {
    const { error } = await supabase.from("janitor").delete().eq("id", janitorId);
    if (error) {
      throw new Error(`Error deleting janitor: ${error.message}`);
    }
  });
});
