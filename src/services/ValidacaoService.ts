export function validarIdade(idade: number): string {
  if (idade < 0) {
    return "Idade inválida";
  }

  if (idade >= 18) {
    return "Maior de idade";
  }

  return "Menor de idade";
}