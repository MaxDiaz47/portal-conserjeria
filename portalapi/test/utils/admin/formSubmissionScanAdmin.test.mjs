import { expect } from "chai";
import supertest from "supertest";
import express from "express";
import bodyParser from "body-parser";
import { createClient } from "@supabase/supabase-js";
import temporaryStore from "../../../utils/temporaryStore.js";
import formSubmissionScanAdmin from "../../../utils/admin/formSubmissionScanAdmin.js";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const app = express();
app.use(bodyParser.json());
app.post(
  "/submit-data",
  (req, res, next) => {
    req.user = "598ebd9a-fee2-4f23-9518-0162155ffb27";
    next();
  },
  formSubmissionScanAdmin
);

describe("formSubmissionScanAdmin", function () {
  this.timeout(10000);

  let supabase;

  beforeEach(() => {
    const supabaseUrl = process.env.supabaseUrl;
    const supabaseKey = process.env.supabaseKey;

    supabase = createClient(supabaseUrl, supabaseKey);

    temporaryStore.get = (user) => ({
      department: "777",
      names: "JUAN ANDRES",
      lastnames: "PEREZ SOTO",
      run: "11.111.111-1",
      birthdate: "1990-05-15",
    });
    temporaryStore.remove = (user) => {};
  });

  it("Debe retornar 400 si no se encuentran datos de la imagen", async () => {
    temporaryStore.get = () => null;

    const res = await supertest(app).post("/submit-data").send({});

    expect(res.status).to.equal(400);
    expect(res.body).to.have.property("message", "No image data found");
  });

  it("Debe retornar 404 si no se encuentran registros de janitors", async () => {
    const res = await supertest(app).post("/submit-data").send({
      department: "777",
      buildingid: "wrong_id",
    });

    expect(res.status).to.equal(404);
    expect(res.body).to.have.property("message", "No se encontraron registros.");
  });

  it("Debe retornar 404 si no se encuentran registros de apartamentos", async () => {
    temporaryStore.get = () => ({
      department: "99999999",
      names: "JUAN ANDRES",
      lastnames: "PEREZ SOTO",
      run: "11.111.111-1",
      birthdate: "1990-05-15",
    });

    const res = await supertest(app).post("/submit-data").send({
      department: "9999999",
      buildingid: "0c6b35d8-8fb3-433a-81aa-9ce25b551453",
    });

    expect(res.status).to.equal(404);
    expect(res.body).to.have.property(
      "message",
      "No se encontraron registros. Por favor, ingrese un departamento válido."
    );
  });

  it("Debe insertar los datos correctamente y retornar 'Data submitted'", async () => {
    const res = await supertest(app).post("/submit-data").send({
      department: "777",
      buildingid: "0c6b35d8-8fb3-433a-81aa-9ce25b551453",
    });

    expect(res.status).to.equal(200);
    expect(res.body).to.equal("Data submitted");
  });

  it("Debe capturar y manejar errores de inserción correctamente", async () => {
    const res = await supertest(app).post("/submit-data").send({
      department: "777",
      buildingid: "0c6b35d8-8fb3-433a-81aa-9ce25b551453",
      forceError: true,
    });

    expect(res.status).to.equal(500);
    expect(res.body).to.equal("Error inserting data");
  });
});
