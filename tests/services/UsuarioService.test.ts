import { UsuarioService } from "../../src/services/UsuarioService";
import { UsuarioRepository } from "../../src/repositories/UsuarioRepository";

describe("UsuarioService", () => {

  let service: UsuarioService;

  let repository: jest.Mocked<UsuarioRepository>;

  beforeEach(() => {

    repository = {
      buscarPorEmail: jest.fn(),
      criar: jest.fn()
    };

    service = new UsuarioService(repository);

  });

  test("deve cadastrar um usuário válido", async () => {

    repository.buscarPorEmail.mockResolvedValue(null);

    repository.criar.mockResolvedValue({
      id: 1,
      nome: "Carlos",
      email: "carlos@email.com"
    });

    const resultado = await service.cadastrar(
      "Carlos",
      "carlos@email.com",
      "12345678"
    );

    expect(resultado).toEqual({
      id: 1,
      nome: "Carlos",
      email: "carlos@email.com"
    });

  });

  test("não deve cadastrar usuário sem nome", async () => {

  await expect(
    service.cadastrar(
      "",
      "carlos@email.com",
      "12345678"
    )
  ).rejects.toThrow("Nome obrigatório");

  expect(repository.criar).not.toHaveBeenCalled();

});

test("não deve cadastrar usuário com e-mail inválido", async () => {

  await expect(
    service.cadastrar(
      "Carlos",
      "carlos-email.com",
      "12345678"
    )
  ).rejects.toThrow("E-mail inválido");

  expect(repository.buscarPorEmail).not.toHaveBeenCalled();

});

test("não deve cadastrar senha com menos de oito caracteres", async () => {

  await expect(
    service.cadastrar(
      "Carlos",
      "carlos@email.com",
      "123"
    )
  ).rejects.toThrow("A senha deve possuir pelo menos oito caracteres");

  expect(repository.buscarPorEmail).not.toHaveBeenCalled();

});

test("não deve cadastrar usuário com e-mail duplicado", async () => {

  repository.buscarPorEmail.mockResolvedValue({
    id: 1,
    nome: "Carlos",
    email: "carlos@email.com"
  });

  await expect(
    service.cadastrar(
      "Outro Carlos",
      "carlos@email.com",
      "12345678"
    )
  ).rejects.toThrow("E-mail já cadastrado");

  expect(repository.criar).not.toHaveBeenCalled();

});

});