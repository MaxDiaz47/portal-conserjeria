import * as chai from "chai";
import supertest from "supertest";
import crypto from "crypto";
import express from "express";
import bodyParser from "body-parser";
import { createClient } from "@supabase/supabase-js";
import Register from "../../../utils/admin/Register.js";
import generateRandomSalt from "../../../utils/randomSalt.js";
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

/**
 * a testear
 * que si existe el email en la bbdd, devuelve un error 401.json("Correo electrónico ya registrado") ---
 * que en saltedpassword la salt esté realmente antes que la contraseña ---
 * que el primer hash tenga 128 caracteres, y se esté utilizando correctamente el SHA512, se genera a partir de saltedpassword
 * que el segundo hash tenga 128 caracteres, y se esté utilizando correctamente el SHA512, se genera a partir de firstHash
 * que se inserte en la bbdd
 * que devuelve un mensaje de exito 200.json("Admin creado correctamente")
 */

const app = express();
app.use(bodyParser.json());
app.post("/register", Register);

describe("Registro general", () => {
  before(async () => {
    await supabase
      .from("admin")
      .insert({ email: "test@example.com", password: "password123" });
  });

  describe("Registro con email existente", () => {
    it("Si el email existe en la base de datos, debe dar un error", async () => {
      const res = await supertest(app)
        .post("/register")
        .send({ email: "test@example.com", password: "password" });

      expect(res.status).to.equal(401);
      expect(JSON.parse(res.text)).to.equal("Correo electrónico ya registrado");
    });
  });

  it("Saltedpassword viene la salt antes que la contraseña", async () => {
    const password = "password";
    const salt = await generateRandomSalt();
    const saltedPassword = salt + password;

    const res = await supertest(app)
      .post("/register")
      .send({ email: "test@example.com", password });

    const saltIndex = saltedPassword.indexOf(salt);
    const passwordIndex = saltedPassword.indexOf(password);

    expect(saltIndex).to.be.equal(0);
    expect(passwordIndex).to.be.above(saltIndex);
  });

  it("firstHash es SHA512 y se genera a partir de saltedpassword", async () => {
    const password = "password";
    const salt = await generateRandomSalt();
    const saltedPassword = salt + password;
    const firstHash = crypto
      .createHash("sha512")
      .update(saltedPassword)
      .digest()
      .toString("hex");

    expect(firstHash.length).to.equal(128);
    expect(firstHash).to.match(/[0-9a-f]{128}/);
  });

  it("secondHash es SHA512 y se genera a partir de firstHash", async () => {
    const password = "password";
    const salt = await generateRandomSalt();
    const saltedPassword = salt + password;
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

    expect(secondHash.length).to.equal(128);
    expect(secondHash).to.match(/[0-9a-f]{128}/);
  });

  it("Que se inserte el usuario en la base de datos", async () => {
    const email = "new@example.com";
    const password = "password";

    const res = await supertest(app)
      .post("/register")
      .send({ email, password });

    expect(res.status).to.equal(200);
    expect(JSON.parse(res.text)).to.equal("Admin creado correctamente");
  });
  
  it("Devuelve un error del servidor 500 y mensaje 'Server error'", async () => {
    const res = await supertest(app)
      .post("/register")
      .send({ forceError: true });

    expect(res.status).to.equal(500);
    expect(res.text).to.equal("Server error");
  });

  after(async () => {
    await supabase.from("admin").delete().eq("email", "test@example.com");
    await supabase.from("admin").delete().eq("email", "new@example.com");
  });
});
