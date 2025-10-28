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
    link: "/pdfs/Architecture_High-Lights_2013.pdf",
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
    link: "/pdfs/C3_333_2012.pdf",
  },
  {
    id: "4",
    title: "Domingos Sequeira Secondary School",
    publication:
      "Modern Decoration Magazine – N.º 234, School Design Series, Shenzhen Xinlian Artistic Printing CO, China",
    date: "2012",
    link: "/pdfs/Modern_Decoration_Magazine_234_2012.pdf",
  },
  {
    id: "5",
    title: "Domingos Sequeira Secondary School",
    publication:
      "Wall Elements Pixel Wall, Phoenix Publishing and Media Group Tianjin Ifengspace Culture & Media CO, China",
    date: "2012",
    link: "/pdfs/Wall_Elements_Pixel_Wall_2012.pdf",
  },
  {
    id: "6",
    title: "Manuel I Secondary School | Domingos Sequeira Secondary School",
    publication:
      "School Architecture Design for Elementary and Secondary Schools, Phoenix Publishing and Media Group Tianjin Ifengspace Culture & Media CO, China",
    date: "2011",
    link: "/pdfs/School_Architecture_2011.pdf",
  },
  {
    id: "7",
    title: "BFJ Arquitectos – Escuela Secundaria en Beja (Portugal)",
    publication: "AV Monografías, Arquitectura Viva SL, Espanha",
    date: "2011",
    link: "/pdfs/AV_Monografias_2011.pdf",
  },
  {
    id: "8",
    title: "Monte dos Mosqueiros",
    publication: "Remodeling Country Homes, Loft Publications, Barcelona",
    date: "2008",
    link: "/pdfs/Remodeling_Country_Homes_2008.pdf",
  },
  {
    id: "9",
    title: "Monte dos Mosqueiros",
    publication: "200 Outstanding House Ideas, Firefly Books",
    date: "2008",
    link: "/pdfs/200_Outstanding_House_Ideas_2008.pdf",
  },
  {
    id: "10",
    title: "Monte dos Mosqueiros",
    publication: "Reabilitación de Casas Rurales, Edições Monsa, Barcelona",
    date: "2007",
    link: "/pdfs/Monsa_AD_2007.pdf",
  },
  {
    id: "11",
    title: "Agriturismo en Portogallo Essencial Modernity",
    publication: "l'ARCA – 214",
    date: "2006",
    link: "/pdfs/l'Arca_214 - Maio 2006.pdf",
  },
  {
    id: "12",
    title: "A 'Casa Ideal' vista por Arquitectos",
    publication: "Jornal Construir 74",
    date: "2006",
    link: "/pdfs/Construir_74 - Abril 2006.pdf",
  },
  {
    id: "13",
    title: "Reabilitar o Positivo, Adicionar em Negativo",
    publication: "Arquitectura Ibérica 12 – Reabilitação",
    date: "2006",
    link: "/pdfs/Arquitectura_Iberica_12_Reabilitacao_Janeiro_Fevereiro_2006.pdf",
  },
  {
    id: "14",
    title: "Autenticidade, Honestidade e Realismo",
    publication: "Jornal Construir 57",
    date: "2005",
    link: "/pdfs/Construir_57 - Julho 2005.pdf",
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
    link: "/pdfs/Archinews_5 - Maio_Junho 2005.pdf",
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
    link: "/pdfs/Construir_52 - Maio 2005.pdf",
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
    birthYear: 1971,
    birthPlace: "Lisboa",
    bio: `Licenciado em Arquitetura pela Faculdade de Arquitetura da Universidade Técnica de Lisboa em 1994.
Concluída a parte escolar do Mestrado em Construção pelo Instituto Superior Técnico, em 1999.
Colaborou com os arquitetos Gonçalo Byrne e Manuel Aires Mateus de 1991 até 1998.
Exerce atividade docente no ISEC desde 1997.
Especialização em Arquitectura de Igrejas pela Faculdade de Arquitectura, Universidade de Lisboa em 2014.
Fundou a BFJ Arquitectos em 1998 em conjunto com os arquitetos José Amaral Pólvora e Bernardo Campos Pereira.`,
    image: "/fap01.jpg",
  },
  {
    name: "José Amaral Pólvora",
    birthYear: 1967,
    birthPlace: "Lisboa",
    bio: `Licenciado em Arquitetura pela Faculdade de Arquitetura da Universidade Técnica de Lisboa em 1992.
Colaborou com os arquitetos Castello Branco, Teresa Ponte e João Pedro Falcão de Campos entre 1991 e 1993.
Colaborou com arquiteto António Nunes de Almeida entre 1993 e 1994.
Exerceu atividade docente na Universitas, ISEC, e Escola Profissional Val do Rio entre 1993 e 2000.
Fundou a BFJ Arquitectos em 1998 em conjunto com os arquitetos Francisco Amaral Pólvora e Bernardo Campos Pereira.`,
    image: "/jam01.jpg",
  },
];

// BFJ Collaborators since 1998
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

// Full list of all projects organized by year
export type ProjectsByYear = {
  year: string;
  projects: string[];
};

export const allProjectsByYear: ProjectsByYear[] = [
  {
    year: "2018",
    projects: [
      "Projeto de reabilitação da casa de Santo António, Mondim da Beira",
      "Projeto de edificação de uma adega nos terrenos do Casal do Torrado, Sintra",
      "Projeto de alterações para a instalação de um elevador num edifico na Estrela, Lisboa",
      "Projeto de reabilitação e ampliação de um edifício no Bairro Alto, Lisboa",
      "Projeto de beneficiação geral da Escola Básica nº33 Santo António em Alvalade, Lisboa",
      "Projeto de alteração e ampliação de um edifício de habitação na Rodrigo da Fonseca, Lisboa [Em co-autoria com o gabinete Appleton e Domingos Arquitectos Lda.]",
      "Projeto de alteração e ampliação de um edifício de habitação na Graça, Lisboa",
      "Projeto de remodelação de um escritório de advogados, Lisboa",
    ],
  },
  {
    year: "2017",
    projects: [
      "Projeto de alterações interiores para melhoria do desempenho funcional e de compartimentação de SCIE no Teatro Nacional D. Maria II, Lisboa ♦",
      "Projeto de sinalética para o bloco dos artistas do Teatro São Luiz, Lisboa ♦",
      "Projeto para a nova cobertura do parque de leilões da APORMOR, Montemor-o-Novo ♦",
      "Concurso limitado para o projeto de um hotel no largo de São Paulo, Lisboa [Em co-autoria com o gabinete Appleton e Domingos Arquitectos Lda.] [2º Classificado]",
      "Projeto de reconstrução e reabilitação do Casal do Torrado, Sintra",
      "Projeto de recuperação e conservação da fachada da Igreja de São Nicolau para a Rua da Prata, Lisboa",
      "Projeto de reconstrução e ampliação para o conjunto de habitações Capuchos Residences, Lisboa",
    ],
  },
  {
    year: "2016",
    projects: [
      "Projeto de recuperação e conservação da montra da joalharia «Ferreira Marques, Filhos» no Rossio, Lisboa ◊",
      "Relatório de Avaliação Prévia e Masterplan para a zona sul do recinto de Mitrena das fábricas Navigator [Em co-autoria com o gabinete Appleton e Domingos Arquitectos Lda.]",
      "Projeto de Creche Modular de Duas Unidades Quinta dos Arcos, Lisboa Em parceria com o gabinete Appleton e Domingos Lda.",
      "Projeto de alteração do posto de transformação do Teatro São Luiz, Lisboa ♦",
      "Projeto de remodelação de 2 Apartamentos na Rua das Portas de Santo Antão, Lisboa",
      "Projeto de alterações para o Banco de Solidariedade da Paróquia de São Nicolau, Lisboa",
    ],
  },
  {
    year: "2015",
    projects: [
      "Projeto de remodelação para as Novas Instalações da APSEI – Associação Portuguesa de Segurança, Sacavém ♦",
      "Projeto de sinalética do MUDE – Museu do Design e da Moda Em co-autoria com o designer Pedro Falcão e o gabinete Appleton e Domingos Lda.",
      "Projeto de alteração do guarda-corpo da cobertura do Teatro Nacional D.Maria II, Lisboa ♦",
      "Projeto de Reabilitação de Habitação na Ericeira ♦",
      "Projeto de remodelação dos escritórios JGA – Jardim Gonçalves & Associados, Lisboa ♦",
    ],
  },
  {
    year: "2014",
    projects: [
      "Projeto de Execução e Assistência Técnica para o conjunto de 11 creches modulares [Em co-autoria com o gabinete Appleton e Domingos Arquitectos Lda.]",
      "Projeto de alteração da entrada do Teatro/ Auditório no Casino Estoril, Cascais",
      "Concurso de conceção/execução para o novo pavilhão das modalidades do Sporting Clube de Portugal",
      "Projeto de remodelação de 2 apartamentos no Restelo, Lisboa",
    ],
  },
  {
    year: "2013",
    projects: [
      "Projeto para um novo confessionário e conjunto de pequenas intervenções na Igreja de São Nicolau, Rua da Vitória, Lisboa ♦",
      "Projeto de reabilitação de Edifício na Mouraria, Rua da Mouraria 38-40, Lisboa ◊",
    ],
  },
  {
    year: "2012",
    projects: [
      "Concurso de Ideias Limitado para o Novo Colégio Mira Rio em Lisboa",
      "Estudo de Ordenamento de Estacionamento e Regeneração de Espaços Urbanos na Freguesia da Penha de França",
      "Estudo de Ordenamento de Estacionamento e Regeneração de Espaços Urbanos na Freguesia de Benfica",
    ],
  },
  {
    year: "2011",
    projects: [
      "Projeto de reabilitação e recuperação do Teatro Trindade, Lisboa ♦",
      "Projeto de remodelação do posto de transformação do Teatro Nacional D.Maria II, Lisboa",
      "Projeto de recuperação e reabilitação de um edifício no centro histórico de Portimão ◊",
      "Projeto de remodelação de um apartamento e terraço no Monte Estoril, Cascais",
    ],
  },
  {
    year: "2010",
    projects: [
      "Projeto de remodelação do Hangar da Escola de Aviação Gestair, Aeródromo de Tires, Cascais",
      "Concurso Tabaqueira Factory Facelift – Remodelação da Unidade Industrial da Tabaqueira, Albarraque, Sintra [2º Classificado]",
      "Projeto para 5 Agências bancárias Deutsche Bank Portugal em diversas localidades do país ♦",
    ],
  },
  {
    year: "2009",
    projects: [
      "Projeto para a Unidade Industrial TSN – Tratamentos Superficiais Navarra, São Marcos, Cacém",
      "Projeto de remodelação de um edifício de habitação no centro histórico de Portimão",
      "Projeto de modernização da Escola Secundária Maria Lamas, Torres Novas",
      "Projeto para 2 agências bancárias Deutsche Bank Portugal ♦",
    ],
  },
  {
    year: "2008",
    projects: [
      "Projeto para uma Creche e Infantário dos 0 – 6 anos, Lumiar, Lisboa",
      "Projeto para a Escola Secundária Domingos Sequeira, Leiria ♦",
      "Concurso para a Capela do Monte do Alberginho, Alcaçer do Sal",
      "Projeto de remodelação de uma casa em Carnide, Lisboa",
      "Projeto para a Clínica Dentária Trinitident, Torre, Cascais ♦",
      "Projeto para agências bancárias Deutsche Bank Portugal em diversas localidades do País ♦",
    ],
  },
  {
    year: "2007",
    projects: [
      "Projeto de remodelação de um edifício de escritórios e habitação em Lisboa",
      "Projeto de remodelação de uma casa na Rua da Beira Litoral, Estoril, Cascais",
      "Projeto para a Unidade Industrial TID – Técnicas Industriales de Decoración, Vale Tripeiro, Benavente",
      "Concurso para o Europan 9 – Ground Strips – Urbanidade nas Periferias",
      "Projeto para os Bairros de Santo Engrácia / Gurugú / Colorines, Badajoz",
      "Projeto de requalificação das Áreas Patrimoniais 1 e 2 da Mina de São Domingos, Mértola",
      "Projeto para a Escola Secundária Dom Manuel I, Beja ♦",
      "Projeto de remodelação de uma casa no Estoril ♦",
      "Projeto de remodelação de um apartamento no Lumiar, Lisboa ♦",
      "Projeto para o Stand do Instituto Superior de Educação e Ciências na Futurália 2007, Lisboa ♦",
      "Projeto para as instalações da Escola Superior Gustavo Eiffel no Lumiar, Lisboa ♦",
      "Projeto para agências bancárias Deutsche Bank Portugal em diversas localidades do País ♦",
    ],
  },
  {
    year: "2006",
    projects: [
      "Projeto de remodelação de um edifício de habitação no centro histórico de Portimão",
      "Projeto para as Lojas Penhalta Novias; Imagem Corporativa e Loja de Aveiro",
      "Projeto de remodelação de uma casa em Vila Nova de Cacela, Tavira ♦",
      "Projeto de remodelação e ampliação de uma casa em Caxias, Oeiras (Casa Raposo II) ♦",
      "Projeto de remodelação de um apartamento na Rua São Felipe Neri, Lisboa ♦",
      "Projeto para agências bancárias do Deutsche Bank Portugal, diversas localidades do País ♦",
      "Concurso para a Agência-Tipo Deutsche Bank Portugal – Normas de arquitetura, elementos fixos e móveis para as agências Deutsche Bank a implementar em Portugal [1º Classificado]",
      "Projeto de merchandising Deutsche Bank Portugal; Normas de merchandising e desenho das peças a implementar nas agências Deutsche Bank Portugal",
    ],
  },
  {
    year: "2005",
    projects: [
      "Projeto de remodelação e ampliação de uma casa em Caxias, Oeiras (Casa Raposo I) ♦",
      "Projeto para o Centro de Intervenção Precoce – Remodelação de posto de primeiros socorros militar em Centro de Avaliação Psicológica de Crianças, Lumiar, Lisboa",
      "Projeto de remodelação da Escola de Aviação Aerocondor, Aeródromo de Tires, Cascais ♦",
      "Projeto para o Gabinete de Apoio ao Desenvolvimento Infantil e à Família / GADIF – Consultório de psicologia infantil e familiar, Lumiar, Lisboa ♦",
      "Projeto para 2 Agências de Investimento Go-Business em Alcobaça e Benedita ♦",
      "Projeto para 2 agências em Lisboa, Promotores Financeiros Deutsche Bank ♦",
    ],
  },
  {
    year: "2004",
    projects: [
      "Projeto de remodelação de arruamentos no centro histórico de Vila Franca de Xira",
      "Projeto de remodelação dos Espaços Comuns do Edifício Principal do ISEL, Lisboa",
      "Concurso para requalificação da Zona Arqueológica do Vale do Ocreza, Mação",
      "Concurso público para a Extensão de Saúde de Castelo do Neiva, Viana do Castelo",
      "Projeto para uma Casa em Salvaterra do Extremo, casa nova e remodelação de abrigo rural ♦",
      "Projeto de remodelação de um apartamento na Av. Elias Garcia, Lisboa ♦",
      "Projeto para 4 agências em diferentes localidades do país, Promotores Financeiros do Deutsche Bank ♦",
    ],
  },
  {
    year: "2003",
    projects: [
      "Projeto para um Condomínio de Três Moradias, Galamares, Sintra",
      "Concurso para a Sede da Delegação do Algarve da Ordem dos Arquitectos, Faro",
      "Concurso para a Europan 7- Intensidade e Diversidade Residencial – O Desafio das Periferias, Évora",
      "Concurso para um Pavilhão Desportivo em Castanheira do Ribatejo",
      "Projeto de remodelação de um apartamento na Quinta da Luz, Carnide, Lisboa ♦",
      "Projeto para 5 agências em diferentes localidades do país, Promotores Financeiros do Deutsche Bank ♦",
    ],
  },
  {
    year: "2002",
    projects: [
      "Concurso para as futuras instalações do complexo industrial SO NACORCK S.A., Coruche",
      "Projeto para uma Clínica de Estética na Urbanização Real Forte, Sacavém ♦",
      "Projeto de licenciamento de alterações de edifício de escritórios na Rua Alexandre Herculano, Lisboa [L]",
      "Conjunto de intervenções localizadas nas instalações da Jardim Gonçalves & Alves Mendes, Sociedade de Advogados, Lisboa ♦",
      "Projeto de remodelação de um apartamento T1 em edifício do início do Século XX, Arroios, Lisboa ♦",
      "Projeto de remodelação de um apartamento T3 nos Olivais, Lisboa ♦",
      "Projeto para 15 agências em diferentes localidades do país, Promotores Financeiros do Deutsche Bank ♦",
    ],
  },
  {
    year: "2001",
    projects: [
      "Concurso para o projeto de beneficiação e remodelação do Palácio da Justiça do Redondo [3º Classificado]",
      "Concurso para uma unidade fabril granuladora de cortiça GRANAZ, na Azaruja [2º Classificado]",
      "Projeto de uma moradia Dr. Júlio César Pereira, Mata do Duque, Benavente",
      "Projeto para uma capela e mobiliário – Paróquia Santa Maria de Belém, Lisboa. Conceção da renovação da sinalética e parte do mobiliário da Igreja dos Jerónimos [PE]",
      "Concurso de Ideias para a recuperação e remodelação do Cine-Teatro de Alcobaça [1º Classificado]",
      "Concurso de Conceção e Construção / Projecto de Recuperação e Remodelação do Cine-Teatro de Alcobaça ♦",
      "Projeto de remodelação de apartamento Guerra Maio, Lumiar, Lisboa ♦",
      "Concurso para a agência-tipo dos Promotores Financeiros Deutsche Bank, incluindo todas as peças de mobiliário e merchandising para o Deutsche Bank Portugal S.A. [1º Classificado]",
      "Projeto de remodelação do apartamento Patrick Van der Valk, Parede, Cascais ♦",
      "Projeto de remodelação da moradia Dr. José Pedro Campos Pereira, Parede, Cascais ♦",
      "Projeto para 26 agências Deutsche Bank em diferentes localidades do país ♦",
    ],
  },
  {
    year: "2000",
    projects: [
      "Projeto para o Laboratório de Análises Clínicas da Laboratório Referência Lda; Lumiar, Lisboa",
      "Projeto de remodelação das casernas do antigo quartel do Lumiar, Lisboa",
      "Estudo de Viabilidade para o Loteamento do antigo quartel do Lumiar, Lisboa",
      "Projeto para o Parque Desportivo de Cantanhede, Cantanhede",
      "Projeto de remodelação do Monte do Alberginho, Alcaçer do Sal ♦",
      "Projeto de remodelação de um apartamento T6 na Urbanização da Portela, Loures ♦",
      "Projeto de remodelação parcial da Escola Vale do Rio, Oeiras ♦",
      "Projeto de reconversão de um Armazém Agrícola em Dois Apartamentos e Garagem, Portel ♦",
      "Concurso para 8 agências em diferentes localidades do país, Promotores Financeiros do Deutsche Bank [1º Classificado]",
    ],
  },
  {
    year: "1999",
    projects: [
      "Projeto de loteamento de um Antigo Complexo Industrial, Azaruja, Évora",
      "Projeto de loteamento de 8 Moradias e renovação de moinho, Cabrela, Montemor-o-Novo",
      "Projeto de remodelação de um Prédio de Habitação na zona Histórica de Évora, Rua Nova ♦",
    ],
  },
  {
    year: "1998",
    projects: ["Projeto de remodelação de uma casa no Restelo, Lisboa ♦"],
  },
  {
    year: "1997",
    projects: [
      "Projeto de remodelação de uma moradia no Banzão, Colares",
      "Estudo prévio para uma moradia em Travassô, Águeda",
      "Projeto para a cozinha do refeitório do Centro Social da Paróquia da Portela ♦",
    ],
  },
  {
    year: "1996",
    projects: [
      "Concurso para novas instalações da empresa SIPACO , Expo Urbe, Lisboa",
      "Projeto para uma casa na Quinta dos Álamos, Évora (Casa Adriano Tique) ♦",
      "Porjeto de interiores de um Stand de automóveis Nacional Car em Alfragide ♦",
      "Projeto para um turismo rural – Monte dos Mosqueiros, Alcalar, Portimão ♦",
      "Projeto para uma casa na Quinta dos Álamos, Évora (Casa António Duque) ♦",
    ],
  },
];
