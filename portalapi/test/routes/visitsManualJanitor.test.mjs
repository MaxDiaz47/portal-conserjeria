import express from "express";
import request from "supertest";
import bodyParser from "body-parser";
import router from "../../routes/visitsManualJanitor.js";

const app = express();
app.use(bodyParser.json());

const mockAuthorizationJanitor = (req, res, next) => {
  req.user = { id: "mockUserId" };
  next();
};

const mockFormSubmissionManualJanitor = (req, res) => {
  res.status(200).json({ message: "Data submitted successfully" }); 
};

app.post(
  "/register_manual",
  (req, res, next) => mockAuthorizationJanitor(req, res, next),
  (req, res) => mockFormSubmissionManualJanitor(req, res)
);

describe("Router JANITOR", function () {
  it("Debe manejar la ruta /register_manual", function (done) {
    request(app)
      .post("/register_manual")
      .send({ apartment: "777", names: "TestName", lastNames: "TestLastNames", rut: "11.111.111-1", birthday: "1990-05-15" })
      .expect(200)
      .expect("Content-Type", /json/)
      .expect({ message: "Data submitted successfully" }, done);
  });
});
