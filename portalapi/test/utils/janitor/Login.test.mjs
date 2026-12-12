import * as chai from "chai";
import supertest from "supertest";
import crypto from "crypto";
import express from "express";
import bodyParser from "body-parser";
import { createClient } from "@supabase/supabase-js";
import Login from "../../../utils/janitor/Login.js";
import jwtGenerator from "../../../utils/janitor/jwtGeneratorJanitor.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const expect = chai.expect;
const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;

const supabase = createClient(supabaseUrl, supabaseKey);

const app = express();
app.use(bodyParser.json());
app.post("/login", Login);

let generatedId;

describe("Login janitor", () => {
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
        email: "test@example.com",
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

    generatedId = data[0].id; 
  });

  after(async () => {
    await supabase.from("janitor").delete().eq("id", generatedId);
  });

  describe("Login con email no existente o contraseña incorrecta", () => {
    it("Si el email no existe en la base de datos, debe dar un error", async () => {
      const res = await supertest(app)
        .post("/login")
        .send({ email: "wrong@example.com", password: "password" });

      expect(res.status).to.equal(401);
      expect(res.body).to.equal("Correo electrónico o contraseña incorrectos");
    });

    it("Si la contraseña no es correcta, debe dar un error", async () => {
      const res = await supertest(app)
        .post("/login")
        .send({ email: "test@example.com", password: "wrongpassword" });

      expect(res.status).to.equal(401);
      expect(res.body).to.equal("Correo electrónico o contraseña incorrectos");
    });
  });

  it("Se le asigna un token con la id del usuario y se le entrega en la respuesta", async () => {
    const res = await supertest(app)
      .post("/login")
      .send({ email: "test@example.com", password: "password" });

      expect(res.status).to.equal(200);
      expect(res.body).to.have.property('token');
  
      const decodedToken = jwt.verify(res.body.token, process.env.jwtSecret);
  
      const expectedToken = jwtGenerator(generatedId);
      const expectedDecodedToken = jwt.verify(expectedToken, process.env.jwtSecret);
  
      expect(decodedToken.user).to.equal(expectedDecodedToken.user);
  });

  
});
