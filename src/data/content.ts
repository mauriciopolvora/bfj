export type Project = {
  id: string;
  title: string;
  description?: string;
  location: string;
  surface?: string;
  year?: string;
  images?: number;
  image?: string;
};

export type Publication = {
  id: string;
  title: string;
  publication: string;
  date: string;
  link?: string;
  image?: string;
};

export type ContactInfo = {
  name?: string;
  title?: string;
  address: string;
  phone: string;
  email: string;
  instagram?: string;
};

export type TeamMember = {
  name: string;
  birthYear?: number;
  birthPlace?: string;
  bio: string;
  image?: string;
};

// All BFJ Arquitectos Projects (208 projects total, 182 built)
export const projects: Project[] = [
  {
    id: "1",
    title: "Reabilitação de um Edifício de Habitação na Rodrigo da Fonseca",
    location: "Rodrigo da Fonseca, Lisboa",
    images: 12,
    image: "/1/thumb.jpg",
  },
  {
    id: "2",
    title: "Reabilitação de um Edifício de Habitação na Graça",
    location: "Graça, Lisboa",
    images: 1,
    image: "/3/thumb.jpg",
  },
  {
    id: "3",
    title: "Capuchos Residences",
    location: "Capuchos",
    images: 11,
    image: "/4/thumb.jpg",
  },
  {
    id: "4",
    title: "Hotel Quarteirão de São Paulo",
    location: "São Paulo",
    images: 10,
    image: "/5/thumb.jpg",
  },
  {
    id: "5",
    title: "Turismo Rural Monte dos Mosqueiros",
    location: "Monte dos Mosqueiros",
    images: 20,
    image: "/6/thumb.jpg",
  },
  {
    id: "6",
    title: "Escola Secundária D.Manuel I",
    location: "Beja",
    images: 9,
    image: "/7/thumb.jpg",
  },
  {
    id: "7",
    title: "Cine-Teatro de Alcobaça",
    location: "Alcobaça",
    images: 10,
    image: "/8/thumb.jpg",
  },
  {
    id: "8",
    title: "Teatro da Trindade",
    location: "Lisboa",
    images: 4,
    image: "/9/thumb.jpg",
  },
  {
    id: "9",
    title: "Escola Secundária Domingos Sequeira",
    location: "Leiria",
    images: 26,
    image: "/10/thumb.jpg",
  },
  {
    id: "10",
    title: "Escola Secundária Maria Lamas",
    location: "Maria Lamas",
    images: 11,
    image: "/11/thumb.jpg",
  },
  {
    id: "11",
    title: "Creches Modulares",
    location: "Múltiplas Localidades",
    images: 20,
    image: "/12/thumb.jpg",
  },
  {
    id: "12",
    title: "Igreja de São Nicolau",
    location: "Lisboa",
    images: 16,
    image: "/13/thumb.jpg",
  },
  {
    id: "13",
    title: "Agências Deutsche Bank Portugal",
    location: "Múltiplas Localidades",
    images: 29,
    image: "/14/thumb.jpg",
  },
  {
    id: "14",
    title: "Tabaqueira",
    location: "Lisboa",
    images: 18,
    image: "/15/thumb.jpg",
  },
  {
    id: "15",
    title: "Capela no Monte do Alberginho",
    location: "Alberginho",
    images: 13,
    image: "/16/thumb.jpg",
  },
  {
    id: "16",
    title: "Pavilhão João Rocha",
    location: "João Rocha",
    images: 13,
    image: "/17/thumb.jpg",
  },
  {
    id: "17",
    title: "Novas Instalações da APSEI – Associação Portuguesa de Segurança",
    location: "Lisboa",
    images: 9,
    image: "/18/thumb.jpg",
  },
  {
    id: "18",
    title: "Reabilitação de Edifício de Habitação em Portimão",
    location: "Portimão",
    images: 20,
    image: "/19/thumb.jpg",
  },
  {
    id: "19",
    title: "Reabilitação de Edifício de Habitação na Mouraria",
    location: "Mouraria, Lisboa",
    images: 20,
    image: "/20/thumb.jpg",
  },
  {
    id: "20",
    title: "Escola na Irlanda",
    location: "Irlanda",
    images: 16,
    image: "/21/thumb.jpg",
  },
  {
    id: "21",
    title: "Reabilitação de Habitação na Ericeira",
    location: "Ericeira",
    images: 9,
    image: "/22/thumb.jpg",
  },
  {
    id: "22",
    title: "Casa Raposo",
    location: "Portugal",
    images: 37,
    image: "/23/thumb.jpg",
  },
  {
    id: "23",
    title: "Teatro D. Maria II",
    location: "Lisboa",
    images: 6,
    image: "/24/thumb.jpg",
  },
  {
    id: "24",
    title: "Colégio Mira Rio",
    location: "Mira Rio",
    images: 10,
    image: "/25/thumb.jpg",
  },
];

// Publications and Media Features
export const publications: Publication[] = [
  {
    id: "1",
    title:
      "D. Manuel I Secondary School | The Modernization of the Domingos Sequeira Secondary School",
    publication: "Architecture Highlights Vol. 6, Shanglin A&C Limited, China",
    date: "2013",
    link: "http://www.bfj.pt/PDF/Architecture_High-Lights_2013.pdf",
  },
  {
    id: "2",
    title: "Colecção 1+1 – BFJ Arquitectos",
    publication:
      "Escola Secundária Domingos Sequeira, Leiria + Escola Secundária D. Manuel I, Beja, UZINA Books, Lisboa",
    date: "2012",
  },
  {
    id: "3",
    title: "D. Manuel I Secondary School – BFJ Arquitectos",
    publication: "C3 – N.º 333, C3 Publishing CO, Korea",
    date: "2012",
    link: "http://www.bfj.pt/PDF/C3_333_2012.pdf",
  },
  {
    id: "4",
    title: "Domingos Sequeira Secondary School",
    publication:
      "Modern Decoration Magazine – N.º 234, School Design Series, Shenzhen Xinlian Artistic Printing CO, China",
    date: "2012",
    link: "http://www.bfj.pt/PDF/Modern_Decoration_Magazine_234_2012.pdf",
  },
  {
    id: "5",
    title: "Domingos Sequeira Secondary School",
    publication:
      "Wall Elements Pixel Wall, Phoenix Publishing and Media Group Tianjin Ifengspace Culture & Media CO, China",
    date: "2012",
    link: "http://www.bfj.pt/PDF/Wall_Elements_Pixel_Wall_2012.pdf",
  },
  {
    id: "6",
    title: "Manuel I Secondary School | Domingos Sequeira Secondary School",
    publication:
      "School Architecture Design for Elementary and Secondary Schools, Phoenix Publishing and Media Group Tianjin Ifengspace Culture & Media CO, China",
    date: "2011",
    link: "http://www.bfj.pt/PDF/School_Architecture_2011.pdf",
  },
  {
    id: "7",
    title: "BFJ Arquitectos – Escuela Secundaria en Beja (Portugal)",
    publication: "AV Monografías, Arquitectura Viva SL, Espanha",
    date: "2011",
    link: "http://www.bfj.pt/PDF/AV_Monografias_2011.pdf",
  },
  {
    id: "8",
    title: "Monte dos Mosqueiros",
    publication: "Remodeling Country Homes, Loft Publications, Barcelona",
    date: "2008",
    link: "http://www.bfj.pt/PDF/Remodeling_Country_Homes_2008.pdf",
  },
  {
    id: "9",
    title: "Monte dos Mosqueiros",
    publication: "200 Outstanding House Ideas, Firefly Books",
    date: "2008",
  },
  {
    id: "10",
    title: "Monte dos Mosqueiros",
    publication: "Reabilitación de Casas Rurales, Edições Monsa, Barcelona",
    date: "2007",
  },
  {
    id: "11",
    title: "Agriturismo en Portogallo Essencial Modernity",
    publication: "l'ARCA – 214",
    date: "2006",
  },
  {
    id: "12",
    title: "A 'Casa Ideal' vista por Arquitectos",
    publication: "Jornal Construir 74",
    date: "2006",
  },
  {
    id: "13",
    title: "Reabilitar o Positivo, Adicionar em Negativo",
    publication: "Arquitectura Ibérica 12 – Reabilitação",
    date: "2006",
  },
  {
    id: "14",
    title: "Autenticidade, Honestidade e Realismo",
    publication: "Jornal Construir 57",
    date: "2005",
  },
  {
    id: "15",
    title: "A Arte de Reabilitar as Artes",
    publication: "Caras Decoração",
    date: "2005",
  },
  {
    id: "16",
    title: "Amaral Pólvora vence o Prémio Leca",
    publication: "ArchiNews 5",
    date: "2005",
  },
  {
    id: "17",
    title: "Prémio Leca de Construção",
    publication: "Jornal de Negócios",
    date: "2005",
  },
  {
    id: "18",
    title: "Projecto do cine-teatro vence prémio",
    publication: "Jornal de Leiria",
    date: "2005",
  },
  {
    id: "19",
    title: "Francisco Amaral Pólvora vence prémio Leca",
    publication: "Jornal Construir 52",
    date: "2005",
  },
  {
    id: "20",
    title: "Monografia Prémio Leca de Construção",
    publication: "3.ª edição, maxit Group",
    date: "2004",
  },
  {
    id: "21",
    title: "Agências Deutsche Bank – Opções do projecto",
    publication: "iduna",
    date: "2004",
  },
];

// Team Members
export const teamMembers: TeamMember[] = [
  {
    name: "Francisco Amaral Pólvora",
    birthPlace: "Lisboa",
    birthYear: 1971,
    bio: `Licenciado em Arquitetura pela Faculdade de Arquitetura da Universidade Técnica de Lisboa em 1994.
Concluída a parte escolar do Mestrado em Construção pelo Instituto Superior Técnico, em 1999.
Colaborou com os arquitetos Gonçalo Byrne e Manuel Aires Mateus de 1991 até 1998.
Exerce atividade docente no ISEC desde 1997.
Especialização em Arquitectura de Igrejas pela Faculdade de Arquitectura, Universidade de Lisboa em 2014.
Fundou a BFJ Arquitectos em 1998 em conjunto com os arquitetos José Amaral Pólvora e Bernardo Campos Pereira.`,
  },
  {
    name: "José Amaral Pólvora",
    birthPlace: "Lisboa",
    birthYear: 1967,
    bio: `Licenciado em Arquitetura pela Faculdade de Arquitetura da Universidade Técnica de Lisboa em 1992.
Colaborou com os arquitetos Castello Branco, Teresa Ponte e João Pedro Falcão de Campos entre 1991 e 1993.
Colaborou com arquiteto António Nunes de Almeida entre 1993 e 1994.
Exerceu atividade docente na Universitas, ISEC, e Escola Profissional Val do Rio entre 1993 e 2000.
Fundou a BFJ Arquitectos em 1998 em conjunto com os arquitetos Francisco Amaral Pólvora e Bernardo Campos Pereira.`,
  },
];

// Collaborators List
export const collaborators: string[] = [
  "Alexandre Matos",
  "Ana Cristina Marques",
  "Ana Ilharco",
  "Ana Natário",
  "Ana Rita Oliveira",
  "António de Vasconcelos",
  "Carmo Pupo Correia",
  "Carmo Cardoso",
  "Catarina Maio",
  "Diogo Andrade e Sousa",
  "Filipa Anacoreta Correia",
  "Gonçalo Santareno Bento",
  "Gustavo Abreu",
  "Ignácio Ulecia",
  "Jaquelina Sio",
  "Joana Alcoforado",
  "Julio Senra",
  "Madalena Cabral",
  "Mariana Baptista",
  "Mariana Peralta",
  "Miguel Jarroca",
  "Nuno Lucas",
  "Pascale Dubé",
  "Pedro Borges",
  "Pedro Prata",
  "Pedro Ghira Viana",
  "Sara Leão",
  "Sérgio Guerra",
  "Teresa Correia",
];

// Contact Information
export const contactInfo: ContactInfo = {
  address: "Alameda das Linhas de Torres, 179, Armazém 11.2, 1750-142 Lisboa",
  phone: "[+351] 21 849 80 02",
  email: "bfj.arquitectos@gmail.com",
  instagram: "https://www.instagram.com/bfjarquitectos/",
};

export const teamContacts = [
  {
    name: "Francisco Amaral Pólvora",
    phone: "[+351] 91 663 86 10",
    email: "francisco.polvora@gmail.com",
  },
  {
    name: "José Amaral Pólvora",
    phone: "[+351] 91 970 02 22",
    email: "jose.polvora@gmail.com",
  },
];

// Atelier / Office Content
export const atelierContent = {
  title: "A BFJ Arquitectos",
  description: `A BFJ Arquitectos, Lda. iniciou atividade em 1998, contando presentemente com 208 projetos realizados, dos quais 182 se encontram construídos.

A BFJ Arquitectos coordena toda a equipa técnica em cada projeto, selecionando as melhores equipas de especialidades de acordo com as características de cada projeto que desenvolve.

Na abordagem de cada projeto, é efetuado um criterioso estudo do programa funcional de acordo com as exigências do cliente, os conhecimentos técnicos dos especialistas e outros intervenientes relevantes. As soluções mais inovadoras atingem-se através de um intenso trabalho de pesquisa arquitetónica e pluridisciplinar, e a elaboração de modelos e maquetas de estudo durante todas as fases do projeto. As ideias melhor adequadas às pretensões do cliente e ao programa preliminar proposto surgem através do trabalho de equipa e da integração dos vários fatores locais, técnicos, funcionais e legais num conceito único e integrado de acordo com a natureza de cada proposta.

Todos os projetos, indiferentemente da dimensão, são desenvolvidos desde a escala territorial, urbana e construtiva até ao mais pequeno pormenor construtivo. O controlo de cada vertente do projeto começa com o programa preliminar e o levantamento, e acompanha o projeto em todas as suas fases, incluindo a assistência técnica em obra e acompanhamento pós-obra. Questões de qualidade espacial, condições locais, custos de construção e operacionalidade, ciclo de vida do edifício, materiais e soluções construtivas, sustentabilidade ambiental e económica, consumos energéticos, fatores de utilização, segurança e funcionalidade são todas ponderadas e incluídas na arquitetura de cada projeto da BFJ Arquitectos.`,
};
