import { validarIdade } from "../../src/services/ValidacaoService";

describe("validarIdade", () => {

  it("deve identificar idade inválida", () => {
    expect(validarIdade(-5)).toBe("Idade inválida");
  });

  it("deve identificar maior de idade", () => {
    expect(validarIdade(24)).toBe("Maior de idade");
  });

  it("deve identificar menor de idade", () => {
    expect(validarIdade(15)).toBe("Menor de idade");
  });

});