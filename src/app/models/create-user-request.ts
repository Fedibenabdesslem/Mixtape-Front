export class CreateUserRequest {
  constructor(
    public email: string,
    public nom: string,
    public motDePasse: string,
    public reMotDePasse: string,
    public rolesIds: number[]
  ) {}
}
