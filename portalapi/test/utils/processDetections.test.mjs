import { expect } from "chai";
import processDetections from "../../utils/processDetections.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe("processDetections", () => {
  let detections;

  before(() => {
    const dataPath = path.join(__dirname, "./json/detections.json");
    const rawData = fs.readFileSync(dataPath);
    detections = JSON.parse(rawData);
  });

  it("Extrae los datos relevantes de las detecciones de texto", async () => {
    const result = await processDetections(detections);

    expect(result).to.have.property("names", "JUAN ANDRES");
    expect(result).to.have.property("lastnames", "PEREZ SOTO");
    expect(result).to.have.property("run", "11.111.111-1");
    expect(result).to.have.property("birthdate", "1990-05-15");
  });

  it("No hay fechas válidas y/ potenciales", async () => {
    const detectionsWithoutDates = detections.map((d) => {
      if (d.description.includes("2003")) {
        d.description = d.description.replace("2003", "xxxx");
      }
      return d;
    });

    for (let detection of detectionsWithoutDates) {
      detection.description = detection.description.replace(
        /\d{2}\s(JAN|FEB|MAR|APR|MAY|JUN|JUL|AUG|SEP|OCT|NOV|DEC)\s\d{4}/gi,
        "xxxx"
      );
    }

    try {
      await processDetections(detectionsWithoutDates);
      throw new Error("Expected error was not thrown");
    } catch (error) {
      expect(error.message).to.equal("No valid dates found");
    }
  });

  it("Debe seleccionar la fecha más antigua correctamente", async () => {
    const detectionsWithDates = [
      { description: "01 JAN 2020" },
      { description: "01 JAN 2010" },
      { description: "01 JAN 2000" },
      { description: "01 JAN 2015" }
    ];

    const result = await processDetections(detectionsWithDates);

    expect(result).to.have.property("birthdate", "2000-01-01");
  });
});
