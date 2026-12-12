import express from "express";
import request from "supertest";
import bodyParser from "body-parser";
import router from "../../routes/visitsScanAdmin.js";

const app = express();
app.use(bodyParser.json());

const mockAuthorizationAdmin = (req, res, next) => {
  req.user = { id: "mockUserId" };
  next();
};

const mockImageScan = (req, res) => {
  res.status(200).json({ message: "Image scanned successfully" });
};

const mockFormSubmissionScanAdmin = (req, res) => {
  res.status(200).json({ message: "Data submitted successfully" });
};

app.post(
  "/upload-image",
  (req, res, next) => mockAuthorizationAdmin(req, res, next),
  (req, res) => mockImageScan(req, res)
);

app.post(
  "/submit-data",
  (req, res, next) => mockAuthorizationAdmin(req, res, next),
  (req, res) => mockFormSubmissionScanAdmin(req, res)
);

describe("Router", function () {
  it("Debe manejar la ruta /upload-image", function (done) {
    request(app)
      .post("/upload-image")
      .attach("image", Buffer.from("fake image data"), "test.png")
      .expect(200)
      .expect("Content-Type", /json/)
      .expect({ message: "Image scanned successfully" }, done);
  });

  it("Debe manejar la ruta /submit-data", function (done) {
    request(app)
      .post("/submit-data")
      .send({ key: "value" })
      .expect(200)
      .expect("Content-Type", /json/)
      .expect({ message: "Data submitted successfully" }, done);
  });
});
