const usuarios = [
    { email: "joao.silva@teste.com", senha: "123", nome: "João Silva", cpf: "12345678901", id: "CL001", admin: true },
    { email: "maria.souza@teste.com", senha: "456", nome: "Maria Souza", cpf: "12345678902", id: "CL002", admin: false },
    { email: "carlos.lima@teste.com", senha: "789", nome: "Carlos Lima", cpf: "12345678903", id: "CL003" , admin: false},
    { email: "ana.costa@teste.com", senha: "321", nome: "Ana Costa", cpf: "12345678904", id: "CL004" , admin: false},
    { email: "pedro.alves@teste.com", senha: "654", nome: "Pedro Alves", cpf: "12345678905", id: "CL005" , admin: false},
    { email: "juliana.rocha@teste.com", senha: "987", nome: "Juliana Rocha", cpf: "12345678906", id: "CL006" , admin: false},
    { email: "rafael.mendes@teste.com", senha: "111", nome: "Rafael Mendes", cpf: "12345678907", id: "CL007", admin: false },
    { email: "fernanda.gomes@teste.com", senha: "222", nome: "Fernanda Gomes", cpf: "12345678908", id: "CL008", admin: false },
    { email: "lucas.pereira@teste.com", senha: "333", nome: "Lucas Pereira", cpf: "12345678909", id: "CL009" , admin: false},
    { email: "beatriz.oliveira@teste.com", senha: "444", nome: "Beatriz Oliveira", cpf: "12345678910", id: "CL010" , admin: false},
    { email: "gabriel.santos@teste.com", senha: "555", nome: "Gabriel Santos", cpf: "12345678911", id: "CL011", admin: false },
    { email: "camila.ribeiro@teste.com", senha: "666", nome: "Camila Ribeiro", cpf: "12345678912", id: "CL012" , admin: false},
    { email: "thiago.martins@teste.com", senha: "777", nome: "Thiago Martins", cpf: "12345678913", id: "CL013" , admin: false},
    { email: "patricia.freitas@teste.com", senha: "888", nome: "Patrícia Freitas", cpf: "12345678914", id: "CL014", admin: false },
    { email: "bruno.carvalho@teste.com", senha: "999", nome: "Bruno Carvalho", cpf: "12345678915", id: "CL015", admin: false }
];

const compras = [
  { id: "CP001", cliente: "CL015", produto: "PD001", quantidade: 3, valor: 150.00, data: "2026-03-05" },
  { id: "CP002", cliente: "CL003", produto: "PD004", quantidade: 2, valor: 89.90, data: "2026-03-06" },
  { id: "CP003", cliente: "CL011", produto: "PD002", quantidade: 1, valor: 45.50, data: "2026-03-07" },
  { id: "CP004", cliente: "CL008", produto: "PD007", quantidade: 5, valor: 320.00, data: "2026-03-08" },
  { id: "CP005", cliente: "CL012", produto: "PD003", quantidade: 2, valor: 99.99, data: "2026-03-09" },
  { id: "CP006", cliente: "CL015", produto: "PD010", quantidade: 1, valor: 550.00, data: "2026-03-10" },
  { id: "CP007", cliente: "CL006", produto: "PD005", quantidade: 4, valor: 180.75, data: "2026-03-11" },
  { id: "CP008", cliente: "CL015", produto: "PD008", quantidade: 2, valor: 210.00, data: "2026-03-12" },
  { id: "CP009", cliente: "CL011", produto: "PD006", quantidade: 3, valor: 135.40, data: "2026-03-13" },
  { id: "CP010", cliente: "CL014", produto: "PD009", quantidade: 1, valor: 75.00, data: "2026-03-14" }
];

const produtos =[
  {id: "PD001", Nome: "Disco de Vinil", valor: 80, imagem: "", desc: "Disco de Vinil com playlist de músicas do Michael Jackson"}
]