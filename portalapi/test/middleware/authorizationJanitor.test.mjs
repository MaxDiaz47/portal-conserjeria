import * as chai from "chai";
const expect = chai.expect;
import sinon from "sinon";
import jwt from "jsonwebtoken";
import authorizationJanitor from "../../middleware/authorizationJanitor.js";

describe("authorizationJanitor", () => {
  let req, res, next;
  let consoleStub;

  beforeEach(() => {
    req = {
      header: sinon.stub(),
    };
    res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };
    next = sinon.stub();
    process.env.jwtSecret = "secretTest";
    consoleStub = sinon.stub(console, "log"); 
  });

  afterEach(() => {
    sinon.restore();
    delete process.env.jwtSecret;
  });

  it("Debe retornar un 403 si es que no hay token", async () => {
    req.header.returns(null);

    await authorizationJanitor(req, res, next);

    expect(res.status.calledWith(403)).to.be.true;
    expect(res.json.calledWith("No autorizado")).to.be.true;
    expect(next.notCalled).to.be.true;
  });

  it("Debe retornar un 403 cuando el token es invalido", async () => {
    req.header.returns("invalid_token");
    sinon.stub(jwt, "verify").throws();

    await authorizationJanitor(req, res, next);

    expect(res.status.calledWith(403)).to.be.true;
    expect(res.json.calledWith("No autorizado")).to.be.true;
    expect(next.notCalled).to.be.true;

    jwt.verify.restore();
  });

  it("Debe llamar a next si el token es valido", async () => {
    req.header.returns("valid_token");
    sinon.stub(jwt, "verify").returns({ user: { id: "123" } });

    await authorizationJanitor(req, res, next);

    expect(req.user).to.deep.equal({ id: "123" });
    expect(next.called).to.be.true;
    expect(res.status.notCalled).to.be.true;
    expect(res.json.notCalled).to.be.true;

    jwt.verify.restore();
  });

  it("Debe manejar los errores de manera correcta", async () => {
    req.header.returns("valid_token");
    sinon.stub(jwt, "verify").throws(new Error("Unexpected error"));

    await authorizationJanitor(req, res, next);

    expect(res.status.calledWith(403)).to.be.true;
    expect(res.json.calledWith("No autorizado")).to.be.true;
    expect(next.notCalled).to.be.true;

    jwt.verify.restore();
  });
});
