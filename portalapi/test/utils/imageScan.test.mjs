import { expect } from "chai";
import supertest from "supertest";
import crypto from "crypto";
import express from "express";
import multer from "multer";
import bodyParser from "body-parser";
import { createClient } from "@supabase/supabase-js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import imageScan from "../../utils/imageScan.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, "../../.env"), debug: true });

const supabaseUrl = process.env.supabaseUrl;
const supabaseKey = process.env.supabaseKey;
const supabase = createClient(supabaseUrl, supabaseKey);

const app = express();
const upload = multer();

app.use(bodyParser.json());

describe("imageScan", function () {
  this.timeout(10000);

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

    await supabase.from("janitor").insert({
      username: "test@example.com",
      email: "loginjanitor@example.com",
      password: secondHash,
      salt: "asdm$3/dñs",
      firstname: "test",
      lastnames: "test",
      building_id: "0c6b35d8-8fb3-433a-81aa-9ce25b551453",
    });
  });

  it("Debe analizar la imagen y determinar si es frecuente (is_frequent true)", async () => {
    const appWithMiddleware = express();
    appWithMiddleware.use(bodyParser.json());
    appWithMiddleware.post(
      "/image-scan",
      upload.single("file"),
      (req, res, next) => {
        req.user = { id: 1, name: "Test User" };
        next();
      },
      imageScan
    );

    const filePath = path.join(__dirname, "./images/max.jpeg");
    const fileBuffer = fs.readFileSync(filePath);

    const res = await supertest(appWithMiddleware)
      .post("/image-scan")
      .attach("file", fileBuffer, "max.jpeg");

    expect(res.status).to.equal(200);
    expect(res.body).to.equal(true);
  });

  it("Debe analizar la imagen y determinar si no es frecuente (is_frequent false)", async () => {
    const appWithMiddleware = express();
    appWithMiddleware.use(bodyParser.json());
    appWithMiddleware.post(
      "/image-scan",
      upload.single("file"),
      (req, res, next) => {
        req.user = { id: 1, name: "Test User" };
        next();
      },
      imageScan
    );

    const filePath = path.join(__dirname, "./images/gabo.jpg");
    const fileBuffer = fs.readFileSync(filePath);

    const res = await supertest(appWithMiddleware)
      .post("/image-scan")
      .attach("file", fileBuffer, "gabo.jpg");

    expect(res.status).to.equal(200);
    expect(res.body).to.equal(false);
  });

  it("Debe manejar errores en el análisis de la imagen con cliente simulado", async () => {
    const mockClient = {
      textDetection: () => {
        throw new Error("Simulated error");
      },
    };
    app.post(
      "/image-scan",
      upload.single("file"),
      (req, res, next) => {
        req.user = { id: 1, name: "Test User" };
        next();
      },
      async (req, res) => {
        try {
          await imageScan(req, res, mockClient);
        } catch (err) {
          res.status(500).json("Error in image analysis");
        }
      }
    );

    const fileBuffer = Buffer.from("test-image-content");

    const res = await supertest(app)
      .post("/image-scan")
      .attach("file", fileBuffer, "test.png");

    expect(res.status).to.equal(500);
    expect(res.body).to.equal("Error in image analysis");
  });

  after(async () => {
    await supabase
      .from("janitor")
      .delete()
      .eq("email", "loginjanitor@example.com");
  });
});
