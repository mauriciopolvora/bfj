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
    location: "Rodrigo da Fonseca, Lisboa, 2018",
    images: 12,
    image: "/2/thumb.jpg",
    description:
      "O edifício encontra-se num avançado estado de degradação, e muitos dos valores que aí existiam, arruinados ou destruídos, remetem para o universo predial lisboeta do inicio do século XX. O edifício existente serviu de mote para o desenvolvimento do projeto de intervenção, procurando garantir uma ideia de continuidade entre o que é proposto e o existente, entre os elementos novos e antigos. O projeto procura, a partir dos poucos elementos recuperáveis ou reutilizáveis reinventar o edifício conferindo-lhe uma leitura unitária do edifício tanto no espaço como no tempo.",
  },
  {
    id: "2",
    title: "Reabilitação de um Edifício de Habitação na Graça",
    location: "Graça, Lisboa, 2018",
    images: 1,
    image: "/3/thumb.jpg",
    description:
      'O edifício trata-se de uma construção corrente do tipo "gaioleiros", em alvenaria de pedra e cobertura com estrutura de madeira, revestida a telha cerâmica do tipo marselha, e destinado à habitação, cuja utilização se pretende manter. O interior desenvolve-se em dois pisos: rés-do-chão e primeiro andar, com aproveitamento do sótão.',
  },
  {
    id: "3",
    title: "Capuchos Residences",
    location: "Capuchos, 2017",
    images: 11,
    image: "/4/thumb.jpg",
    description:
      'A proposta de reconstrução e ampliação dos edifícios para o conjunto de habitação e comércio "Capuchos Residences", insere-se numa área histórica e consolidada da cidade e num dos eixos de ligação mais importantes desta área entre a parte alta da Colina de Santana (Campo Mártires da Pátria) e a Colina de São Roque (Príncipe Real).',
  },
  {
    id: "4",
    title: "Hotel Quarteirão de São Paulo",
    location: "Lisboa, 2017",
    images: 10,
    image: "/5/thumb.jpg",
    description:
      "O Quarteirão de São Paulo é um edifício com uma grande complexidade histórica e arquitectónica, que tem por base um conjunto de armazéns abobadados, anteriores ao terramoto de 1755. Os prédios de habitação que foram construídos posteriormente adoptaram a configuração pré-existente. A proposta para o novo hotel resulta da consideração do objeto urbano à luz dos requisitos do concurso e da integração dos vários aspetos patrimoniais a serem preservados.",
  },
  {
    id: "24",
    title: "Colégio Mira Rio",
    location: "Lisboa, 2012",
    images: 10,
    image: "/25/thumb.jpg",
    description:
      'A proposta de intervenção tem como princípios estruturantes a pré-existência do Convento de Nossa Senhora da Porta do Céu e a separação dos vários ciclos de ensino. Contempla reabilitação e refuncionalização do antigo Convento, criação de um embasamento construído, e disposição de um novo edifício em "L" que cria um novo pátio.',
  },
  {
    id: "5",
    title: "Turismo Rural Monte dos Mosqueiros",
    location: "Alcalar, 1996-2004",
    images: 20,
    image: "/6/thumb.jpg",
    description:
      "Reconversão de um monte agrícola para funcionar como turismo no espaço rural na vertente de casa de campo. O edifício existente foi recuperado e implantou-se uma nova construção que aproveita o declive natural da encosta formando um embasamento com a piscina e o terraço. Princípios: Reabilitar o positivo; Adicionar em negativo.",
  },
  {
    id: "6",
    title: "Escola Secundária D.Manuel I",
    location: "Beja, 2007-2009",
    images: 9,
    image: "/7/thumb.jpg",
    description:
      "O projeto de modernização da Escola Secundária D.Manuel I, em Beja contempla remodelação dos edifícios existentes, construção de um novo edifício laboratorial, reformulação do antigo recreio coberto dos alunos com nova cobertura de sheds orientados a Norte, nova Biblioteca/Centro de Recursos, e construção de um novo campo de jogos coberto. Todas as intervenções garantem atuais exigências de conforto, segurança e acessibilidade.",
  },
  {
    id: "7",
    title: "Cine-Teatro de Alcobaça",
    location: "Alcobaça, 2000-2003",
    images: 10,
    image: "/8/thumb.jpg",
    description:
      "O projeto de reabilitação do Cine-Teatro de Alcobaça procura identificar os valores arquitetónicos e preservá-los no âmbito do novo programa funcional, que prevê a atualização dos equipamentos e infraestruturas cénicas do Cine-Teatro. O projeto é concebido através de soluções construtivas contemporâneas de forma a permitir manter a leitura do edifício original. Prémio Leca da Construção, 2004.",
  },
  {
    id: "8",
    title: "Teatro da Trindade",
    location: "Lisboa, 2013",
    images: 4,
    image: "/9/thumb.jpg",
    description:
      "O conjunto de intervenções previstas no projecto tem como linha estruturante o necessário incremento do nível de desempenho do Teatro em relação às exigências de segurança contra incêndios. Complementando a resolução de exigências de segurança de carácter estrutural, serão também implementadas melhorias nas infra-estruturas cénicas dotando o Teatro de meios cénicos de acordo com os padrões das actuais salas de espectáculos.",
  },
  {
    id: "9",
    title: "Escola Secundária Domingos Sequeira",
    location: "Leiria, 2008-2010",
    images: 26,
    image: "/10/thumb.jpg",
    description:
      "O projeto de modernização da Escola Secundária Domingos Sequeira contempla construção de um novo edifício que funciona como rótula de interligação dos edifícios existentes, criando uma nova centralidade. Remodelação dos edifícios, novo recreio coberto, novo polidesportivo coberto e remodelação dos espaços exteriores. Menção Honrosa, Prémio Korrodi 2012.",
  },
  {
    id: "10",
    title: "Escola Secundária Maria Lamas",
    location: "Torres Novas, 2009",
    images: 11,
    image: "/11/thumb.jpg",
    description:
      'O projeto contempla adequação do programa funcional, atribuição de uma nova centralidade através de um novo edifício em "T", novo recreio coberto interligado com o espaço de refeitório e cafetaria, criação de um anel de circulação viária de serviço, novo polidesportivo coberto, e remodelação dos espaços exteriores.',
  },
  {
    id: "11",
    title: "Creches Modulares",
    location: "Lisboa, 2011-2014",
    images: 20,
    image: "/12/thumb.jpg",
    description:
      "Conjunto de 11 creches modulares construídas no anel exterior do município de Lisboa. As creches fazem uso de sistemas modulares que permitam prefabricação e uma maior eficácia. Todo o desenho das creches baseia-se numa métrica de 15cm correspondente ao azulejo exterior e faz uso de muito poucos elementos secundários.",
  },
  {
    id: "12",
    title: "Igreja de São Nicolau",
    location: "Lisboa, 2014",
    images: 16,
    image: "/13/thumb.jpg",
    description: "Conjunto de pequenas intervenções, Lisboa, 2014",
  },
  {
    id: "13",
    title: "Agências Deutsche Bank Portugal",
    location: "Portugal, 2006-2009",
    images: 29,
    image: "/14/thumb.jpg",
    description:
      "O programa do cliente pretendia a implementação de uma rede de agências bancárias no território português a edificar num curto espaço de tempo, com economia de meios e custos. Desenvolveu-se uma imagem tipo aplicada a projetos individualizados para cada agência, com soluções que enfatizassem a transparência do vidro, rentabilizando a luz natural durante o dia e determinando uma imagem corporativa através da iluminação integrada na arquitetura.",
  },
  {
    id: "14",
    title: "Tabaqueira",
    location: "Lisboa",
    images: 18,
    image: "/15/thumb.jpg",
    description:
      "Facelift arquitetónico da Tabaqueira E.I.T. com ênfase em soluções sustentáveis. Intervenção procura responder ao programa de requalificação arquitetónica através de um novo revestimento exterior em chapas metálicas perfuradas com aparência vegetal, reformulação da portaria, reorganização do corredor central, intervenção no Edifício do Lago com revestimento de madeira maciça de Jatoba, e remodelação de instalações sanitárias.",
  },
  {
    id: "15",
    title: "Capela no Monte do Alberginho",
    location: "Albarraque, 2011",
    images: 13,
    image: "/16/thumb.jpg",
    description:
      'Um dos aspetos mais marcantes do conjunto de edifícios do Monte do Alberginho é a sua disposição segundo uma malha ortogonal. O seu atual reaproveitamento como "casas de fim de semana" mantém a leitura do seu carácter agrícola original. A proposta para a nova capela vai beber da arquitetura vernacular alentejana e da Igreja da Luz em Ibaraki – Osaka do arquiteto Tadao Ando, com espessas paredes brancas e riqueza lumínica.',
  },
  {
    id: "16",
    title: "Pavilhão João Rocha",
    location: "Lisboa, 2015",
    images: 13,
    image: "/17/thumb.jpg",
    description:
      "Projeto em co-autoria com Appleton e Domingos Arquitetos. Lisboa, 2015.",
  },
  {
    id: "17",
    title: "Novas Instalações da APSEI – Associação Portuguesa de Segurança",
    location: "Sacavém, 2015",
    images: 9,
    image: "/18/thumb.jpg",
    description:
      "O programa elaborado pela APSEI para as suas novas instalações contemplava várias salas de formação teórica e prática, uma zona administrativa, zonas de copa e pequeno bar, serviços técnicos, arrumos e instalações sanitárias. O espaço foi estruturado por uma distribuição racional das circulações em forma de anel, com salas de formação junto às fachadas para aproveitar iluminação e ventilação naturais.",
  },
  {
    id: "18",
    title: "Reabilitação de Edifício de Habitação em Portimão",
    location: "Portimão, 2011",
    images: 20,
    image: "/19/thumb.jpg",
    description:
      "A proposta de recuperação e remodelação procura manter e valorizar os elementos que se consideram de maior interesse arquitetónico. Mantém-se a vocação da construção como edifício de habitação. Todos os elementos de cantaria existentes serão mantidos e recuperados. São agora propostos dois fogos de tipologia T2, e aproveitando o pequeno quintal é proposta a construção de uma garagem.",
  },
  {
    id: "19",
    title: "Reabilitação de Edifício de Habitação na Mouraria",
    location: "Lisboa, 2013",
    images: 20,
    image: "/20/thumb.jpg",
    description:
      "Reabilitação de Edifício de Habitação na Mouraria, Lisboa, 2013",
  },
  {
    id: "20",
    title: "Escola na Irlanda",
    location: "Irlanda, 2013",
    images: 16,
    image: "/21/thumb.jpg",
    description:
      "Projeto em co-autoria com Appleton e Domingos Arquitetos. O desenho da escola nasce a partir de dois eixos principais que se atravessam e percorrem todo o espaço. O eixo longitudinal comunica com a entrada e distribui para a área administrativa, os SEE, a biblioteca e salas de aula. O eixo transversal atravessa a profundidade do edifício e comunica com receção, vestiários e sala polivalente.",
  },
  {
    id: "21",
    title: "Reabilitação de Habitação na Ericeira",
    location: "Ericeira, 2015",
    images: 9,
    image: "/22/thumb.jpg",
    description: "Reabilitação de Habitação na Ericeira, Ericeira, 2015",
  },
  {
    id: "22",
    title: "Casa Raposo",
    location: "Caxias, 2006-2009",
    images: 37,
    image: "/23/thumb.jpg",
    description:
      "Remodelação e ampliação da construção existente através de um novo corpo adossado à fachada poente. O novo corpo respeita a volumetria e proporções da moradia existente. Ao nível do piso térreo está prevista uma nova sala de jantar e a ampliação da cozinha. No primeiro piso está previsto um novo quarto com zona de vestiário e casa de banho.",
  },
  {
    id: "23",
    title: "Teatro D. Maria II",
    location: "Lisboa, 2011",
    images: 6,
    image: "/24/thumb.jpg",
    description:
      "Projeto de conservação e alteração exterior para substituição do guarda-corpo da cobertura do Teatro Nacional D. Maria II em Lisboa. Resulta da análise do avançado estado de degradação da antiga guarda e procura respeitar e valorizar os elementos pré-existentes que caracterizam o edifício e o seu valor arquitetónico e patrimonial.",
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
