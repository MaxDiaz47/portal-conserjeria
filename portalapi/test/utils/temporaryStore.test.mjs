import { expect } from "chai";
import { get, set, remove, clear } from "../../utils/temporaryStore.js";

describe("store module", () => {

  beforeEach(() => {
    clear();
  });

  it("Debe guardar y recuperar un valor", () => {
    set("key1", "value1");
    const value = get("key1");
    expect(value).to.equal("value1");
  });

  it("Debe devolver undefined para una clave no existente", () => {
    const value = get("nonExistentKey");
    expect(value).to.be.undefined;
  });

  it("Debe eliminar un valor guardado", () => {
    set("key2", "value2");
    remove("key2");
    const value = get("key2");
    expect(value).to.be.undefined;
  });

  it("Debe limpiar todos los valores", () => {
    set("key1", "value1");
    set("key2", "value2");
    clear();
    expect(get("key1")).to.be.undefined;
    expect(get("key2")).to.be.undefined;
  });

});
