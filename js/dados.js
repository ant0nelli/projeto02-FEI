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
  { id: "CP001", cliente: "CL015", produto: "PD001", quantidade: 3, valor: 150.00, data: "05/03/2026" },
  { id: "CP002", cliente: "CL003", produto: "PD004", quantidade: 2, valor: 89.90, data: "06/03/2026" },
  { id: "CP003", cliente: "CL011", produto: "PD002", quantidade: 1, valor: 45.50, data: "08/03/2026" },
  { id: "CP004", cliente: "CL008", produto: "PD007", quantidade: 5, valor: 320.00, data: "10/03/2026" },
  { id: "CP005", cliente: "CL012", produto: "PD003", quantidade: 2, valor: 99.99, data: "15/03/2026" },
  { id: "CP006", cliente: "CL015", produto: "PD010", quantidade: 1, valor: 550.00, data: "20/03/2026" },
  { id: "CP007", cliente: "CL006", produto: "PD005", quantidade: 4, valor: 180.75, data: "26/03/2026" },
  { id: "CP008", cliente: "CL015", produto: "PD008", quantidade: 2, valor: 210.00, data: "30/03/2026" },
  { id: "CP009", cliente: "CL011", produto: "PD006", quantidade: 3, valor: 135.40, data: "04/04/2026" },
  { id: "CP010", cliente: "CL014", produto: "PD009", quantidade: 1, valor: 75.00, data: "04/04/2026" }
];


const produtos = [
  {
    id: "PD001",
    nome: "Michael Jackson - Thriller",
    lancamento: 1982,
    genero: "Pop",
    preco: 120.00,
    imagem: "assets/img/produtos/thriller.jpg",
    descricao: "Edição em vinil do álbum 'Thriller', com capa icônica e todas as faixas clássicas de Michael Jackson. Inclui encarte original."
  },
 {
  id: "PD002",
  nome: "The Beatles - Abbey Road",
  genero: "Rock",
  lancamento: 1969,
  preco: 150.00,
  imagem: "assets/img/produtos/abbey_road.webp",
  descricao: "Vinil de 'Abbey Road' dos Beatles, remasterizado para audição em alta fidelidade. Ideal para colecionadores e amantes de rock clássico."
  },
  {
    id: "PD003",
    nome: "Pink Floyd - The Dark Side of the Moon",
    lancamento: 1973,
    genero: "Rock",
    preco: 160.00,
    imagem: "assets/img/produtos/dark_side.jpeg",
    descricao: "Vinil do álbum 'The Dark Side of the Moon', com mixagem analógica e capa com o icônico prisma. Perfeito para audição detalhada."
  },
  {
    id: "PD004",
    nome: "Nirvana - Nevermind",
    lancamento: 1991,
    genero: "Rock",
    preco: 130.00,
    imagem: "assets/img/produtos/nevermind.webp",
    descricao: "Vinil do clássico 'Nevermind' do Nirvana, trazendo o grunge dos anos 90 em edição de colecionador, com encarte ilustrado."
  },
  {
    id: "PD005",
    nome: "Fleetwood Mac - Rumours",
    lancamento: 1977,
    genero: "Rock",
    preco: 140.00,
    imagem: "assets/img/produtos/rumours.jpg",
    descricao: "Disco de vinil de 'Rumours', da Fleetwood Mac, com som quente e capa icônica. Um verdadeiro clássico do rock/pop."
  }
];