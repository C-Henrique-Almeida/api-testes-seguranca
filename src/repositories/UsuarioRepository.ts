export interface Usuario {
  id: number;
  nome: string;
  email: string;
}

export interface UsuarioRepository {
  buscarPorEmail(email: string): Promise<Usuario | null>;

  criar(
    dados: Omit<Usuario, "id">
  ): Promise<Usuario>;
}