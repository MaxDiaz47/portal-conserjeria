import * as chai from "chai";
const expect = chai.expect;
import jwt from "jsonwebtoken";
import jwtGenerator from "../../../utils/janitor/jwtGeneratorJanitor.js";
/**
 * a testear
 * que en el payload contenga el user id como user
 * que en el payload contenga el usertype adecuado
 * que el token expire en una hora
 * que el token generado sea válido
 */
describe("jwtGeneratorJanitor", () => {
  beforeEach(() => {
    process.env.jwtSecret = "secretTest";
  });

  it("payload contiene el user_id y usertype adecuado", () => {
    const user_id = "upaupa1234upaupa";
    const token = jwtGenerator(user_id);
    const decoded = jwt.decode(token, process.env.jwtSecret);

    expect(decoded).to.have.property("user", user_id);
    expect(decoded).to.have.property("userType", "janitor");
  });

  it("jwt generado es válido", () => {
    const user_id = "upaupa1234upaupa";
    const token = jwtGenerator(user_id);
    const decoded = jwt.verify(token, process.env.jwtSecret);

    expect(decoded).to.have.property("user", user_id);
    expect(decoded).to.have.property("userType", "janitor");
    expect(decoded).to.have.property("exp");
  });

  it("jwt expira en 1 hora", () => {
    const user_id = "upaupa1234upaupa";
    const token = jwtGenerator(user_id);
    const decoded = jwt.decode(token, process.env.jwtSecret);

    const iat = decoded.iat;

    const expiration = iat + 3600;
    expect(decoded.exp).to.be.closeTo(expiration, 30);
  });

  afterEach(() => {
    delete process.env.jwtSecret;
  });
});
