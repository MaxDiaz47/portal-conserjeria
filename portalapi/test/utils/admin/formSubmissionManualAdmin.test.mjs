import { expect } from "chai";
import supertest from "supertest";
import express from "express";
import bodyParser from "body-parser";
import { createClient } from "@supabase/supabase-js";
import formSubmissionManualAdmin from "../../../utils/admin/formSubmissionManualAdmin.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const app = express();
app.use(bodyParser.json());
app.post(
  "/register_manual",
  (req, res, next) => {
    req.user = "598ebd9a-fee2-4f23-9518-0162155ffb27";
    next();
  },
  formSubmissionManualAdmin
);

describe("formSubmissionManualAdmin", function () {
  this.timeout(10000);

  let supabase;

  beforeEach(() => {
    const supabaseUrl = process.env.supabaseUrl;
    const supabaseKey = process.env.supabaseKey;

    supabase = createClient(supabaseUrl, supabaseKey);
  });

  after(async () => {
    await supabase.from("visits").delete().eq("visitnames", "TestName");
  });

  it("Si es frecuente, debe devolver true'", async () => {
    const timestampNow = Date.now();
    const date = new Date(timestampNow);
    const timestampz = date.toISOString();
    const res = await supertest(app).post("/register_manual").send({
      apartment: "777",
      names: "TestName",
      lastNames: "TestLastNames",
      rut: "22.222.222-2",
      birthday: timestampz,
      buildingid: "0c6b35d8-8fb3-433a-81aa-9ce25b551453",
    });

    expect(res.status).to.equal(200);
    expect(res.body).to.equal(true);
  });

  it("Si no es frecuente, debe devolver false'", async () => {
    const timestampNow = Date.now();
    const date = new Date(timestampNow);
    const timestampz = date.toISOString();
    const res = await supertest(app).post("/register_manual").send({
      apartment: "777",
      names: "TestName",
      lastNames: "TestLastNames",
      rut: "11.111.111-1",
      birthday: timestampz,
      buildingid: "0c6b35d8-8fb3-433a-81aa-9ce25b551453",
    });

    expect(res.status).to.equal(200);
    expect(res.body).to.equal(false);
  });

  it("Debe capturar y manejar errores de inserción correctamente", async () => {
    const timestampNow = Date.now();
    const date = new Date(timestampNow);
    const timestampz = date.toISOString();

    const res = await supertest(app).post("/register_manual").send({
      apartment: "777",
      names: "TestName",
      lastNames: "TestLastNames",
      rut: "11.111.111-1",
      birthday: null,
      buildingid: "0c6b35d8-8fb3-433a-81aa-9ce25b551453",
    });

    expect(res.status).to.equal(500);
    expect(res.body).to.equal("Error inserting data");
  });

  it("Debe retornar 404 si no se encuentran registros de apartamentos", async () => {
    const timestampNow = Date.now();
    const date = new Date(timestampNow);
    const timestampz = date.toISOString();
    const res = await supertest(app).post("/register_manual").send({
      department: "9999999",
      names: "TestName",
      lastNames: "TestLastNames",
      rut: "22.222.222-2",
      birthday: timestampz,
      buildingid: "0c6b35d8-8fb3-433a-81aa-9ce25b551453",
    });

    expect(res.status).to.equal(404);
    expect(res.body).to.have.property(
      "message",
      "No se encontraron registros. Por favor, apartamentos válidos."
    );
  });
});
