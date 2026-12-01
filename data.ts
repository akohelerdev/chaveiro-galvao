import { Key, Car, Wrench, Shield, Home, Clock, MapPin, Star, Bike, Unlock, ShieldCheck } from 'lucide-react';
import { ServiceItem, Testimonial, Stat, FaqItem } from './types';


export const COMPANY_INFO = {
  name: "RM Chaveiro",
  whatsapp: "5511969910379",
  phone: "11 96991-0379",
  address: "",
  neighborhood: "São Paulo Capital",
  city: "São Paulo Capital",
  region: "São Paulo Capital",
  addressLink: "",
  whatsappMessage: "Olá, vim do site e preciso de um serviço de chaveiro.",
  logo: "/logo.webp"
};

export const ROUTES = {
  HOME: '/',
  AUTOMOTIVO: '/automotivo',
  AUTOMOTIVE: '/automotivo',
  ABERTURA_VEICULOS: '/abertura-de-veiculos',
  CHAVES_CODIFICADAS: '/chaves-codificadas',
  CHAVE_CANIVETE: '/chave-canivete',
  CHAVE_PRESENCIAL: '/chave-presencial',
  MOTOS: '/motos',
  FECHADURAS: '/troca-de-fechaduras',
  TROCA_FECHADURAS: '/troca-de-fechaduras',
} as const;

export const navigateTo = (path: string) => {
  const cleanPath = path.startsWith('/') ? path : '/' + path;
  if (window.location.pathname !== cleanPath || window.location.hash) {
    window.history.pushState({}, '', cleanPath);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
};

export const SERVICES: ServiceItem[] = [
  {
    id: 2,
    title: "Chaveiro Automotivo",
    items: ["Abertura de veículos", "Chaves codificadas", "Chave Canivete", "Smart Key / Presencial"],
    image: "/assets/aistudio/copia_de_chaves_automotivas_9257cbcc.webp",
    icon: Car,
    whatsappMessage: "Olá, vim do site e preciso de um serviço de chaveiro automotivo.",
    link: "/automotivo"
  },
  {
    id: 11,
    title: "Abertura de Veículos sem Danos",
    items: ["Chave trancada dentro", "Abertura técnica sem riscos", "Carros nacionais e importados"],
    image: "/assets/aistudio/Chaveiro_Automotivo_e_Residencial_e7831e4e.webp",
    icon: ShieldCheck,
    whatsappMessage: "Olá, vim do site e preciso de um serviço de chaveiro para abertura.",
    link: "/abertura-de-veiculos"
  },
  {
    id: 1,
    title: "Abertura de Portas",
    items: ["Portas residenciais", "Portas emperradas", "Sem danos à estrutura"],
    image: "/assets/aistudio/abertura_de_portas_79e9d019.webp",
    icon: Home,
    whatsappMessage: "Olá, vim do site e preciso de um serviço de chaveiro."
  },
  {
    id: 3,
    title: "Cópia de Chaves",
    items: ["Comuns e codificadas", "Chaveiro móvel", "Precisão técnica"],
    image: "/assets/aistudio/copia_de_chave_f03df0fb.webp",
    icon: Key,
    whatsappMessage: "Olá, vim do site e preciso de um serviço de chaveiro."
  },
  {
    id: 4,
    title: "Troca de Fechaduras",
    items: ["Cilindros", "Fechaduras inteligentes", "Manutenção completa"],
    image: "/assets/aistudio/WhatsApp_Image_2026-07-07_at_13.11.50__1__b0eb3841.webp",
    icon: Wrench,
    whatsappMessage: "Olá, vim do site e preciso de um serviço de chaveiro.",
    link: "/troca-de-fechaduras"
  },
  {
    id: 5,
    title: "Chaveiro para Motos",
    items: ["Chaves de Presença (Smart Keys)", "Cópias Codificadas", "Abertura de Baús e Travas"],
    image: "/assets/aistudio/chaveiro_para_motos_2578faaa.webp",
    icon: Bike,
    whatsappMessage: "Olá, vim do site e preciso de um serviço de chaveiro para minha moto.",
    link: "/motos"
  }
];

export const GALLERY_IMAGES = [
  "/assets/aistudio/chaveiro__14__81843189.webp",
  "/assets/aistudio/chaveiro__15__dda6cb28.webp",
  "/assets/aistudio/chaveiro__13__366ecc04.webp",
  "/assets/aistudio/chaveiro__12__3470a65c.webp",
  "/assets/aistudio/chaveiro__1__a42b7bff.webp",
  "/assets/aistudio/copia_de_chave_presen_a_e926370f.webp",
  "/assets/aistudio/copia_de_chave_canivete_c32c3b5f.webp",
  "/assets/aistudio/copia_de_chaves_automotivas_9257cbcc.webp",
  "/assets/aistudio/chave_codificada_61bbf99e.webp",
  "/assets/aistudio/chaveiro_automotivo_d128a69e.webp",
  "/assets/aistudio/chaveiro_perto_de_mim_810bc103.webp",
  "/assets/aistudio/chaveiro_por_perto_a70100ed.webp",
  "/assets/aistudio/chaveiro_urgente_bb7a0916.webp",
  "/assets/aistudio/telefone_de_chaveiro_3353b581.webp",
  "/assets/aistudio/preciso_de_um_chaveiro_deb6c779.webp"
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Rodrigo F. Albuquerque", location: "Mooca - SP", text: "Cheguei em casa tarde da noite e a chave quebrou bem dentro da fechadura tetra. O técnico da RM Chaveiro chegou em 20 minutos aqui na Mooca, extraiu o pedaço quebrado sem danificar o cilindro e já fez uma chave nova na hora. Salvou minha noite!", rating: 5, image: "", ownerReply: "Emergência de chave quebrada não escolhe hora, Rodrigo! Nosso plantão aqui na Mooca está sempre de prontidão. Ficamos felizes em ajudar!" },
  { id: 2, name: "Tatiane S. Moretti", location: "Tatuapé - SP", text: "Mudei de apartamento no Tatuapé e pedi a substituição imediata dos segredos das fechaduras das duas portas. O chaveiro foi super pontual, educado e me entregou as cópias lacradas. Segurança impecável.", rating: 5, image: "", ownerReply: "Trocar o segredo ao mudar de imóvel é essencial para a segurança da família, Tatiane. Agradecemos a confiança na RM Chaveiro!" },
  { id: 3, name: "Marcelo B. Alcântara", location: "Vila Mariana - SP", text: "Bati a porta do apartamento com a chave na fechadura pelo lado de dentro. Chamei no WhatsApp e em menos de meia hora o chaveiro destravou com gazua residencial limpa, sem nenhum arranhão na porta de laca.", rating: 5, image: "", ownerReply: "Cuidado absoluto com o acabamento da porta é nossa prioridade, Marcelo. Conte conosco sempre que precisar!" },
  { id: 4, name: "Amanda N. Vasconcelos", location: "Bela Vista - SP", text: "Fiz um pacote de cópias de chaves residenciais simples e tetra para os funcionários do escritório. Todas entraram lisas e perfeitas no miolo de primeira. Corte de precisão excelente.", rating: 5, image: "", ownerReply: "A afiação e precisão na máquina de corte garantem que o miolo não enrosque nem se desgaste, Amanda. Muito obrigado pelo feedback!" },
  { id: 5, name: "Cláudio R. Esteves", location: "Pinheiros - SP", text: "A fechadura do portão da casa emperrou e ninguém conseguia abrir. O profissional desmontou o miolo, ajustou as palhetas e lubrificou tudo. Preço super honesto e serviço transparente.", rating: 5, image: "", ownerReply: "Agradecemos o reconhecimento, Cláudio! Sempre priorizamos consertar e regular quando o mecanismo ainda tem vida útil." },
  { id: 6, name: "Priscila M. Antunes", location: "Santana - SP", text: "Instalaram uma fechadura tetra auxiliar de alta segurança na minha porta social. A furação na madeira maciça ficou perfeita e o alinhamento com o batente super suave.", rating: 5, image: "", ownerReply: "A trava auxiliar tetra traz uma barreira física indispensável para a tranquilidade da casa, Priscila. Conte sempre com a nossa equipe!" },
  { id: 7, name: "Douglas C. Peixoto", location: "Ipiranga - SP", text: "Fiquei trancado para fora de casa em pleno domingo. O atendimento da RM Chaveiro foi extremamente rápido e o chaveiro muito profissional. Recomendo para toda a região.", rating: 5, image: "", ownerReply: "Nosso atendimento 24h atende aos domingos e feriados com a mesma presteza, Douglas. Grande abraço!" },
  { id: 8, name: "Valéria M. Silveira", location: "Perdizes - SP", text: "Perdi as chaves da porta dos fundos e não tinha reserva. O chaveiro confeccionou a nova chave através da desmontagem técnica do cilindro, sem precisar comprar outra fechadura.", rating: 5, image: "", ownerReply: "Fazer a chave direto pelo segredo do tambor gera uma ótima economia, Valéria. Foi um prazer atendê-la!" },
  { id: 9, name: "Robson A. Fagundes", location: "Belém - SP", text: "Troca de fechadura de sobrepor do portão da garagem. Chaveiro chegou uniformizado, com maquinário próprio e emitiu comprovante na hora. Muito caprichoso.", rating: 5, image: "", ownerReply: "Profissionalismo, clareza e ferramentas adequadas são o padrão da RM Chaveiro, Robson. Obrigado pela confiança!" },
  { id: 10, name: "Juliana P. Dornelles", location: "Consolação - SP", text: "Excelente atendimento para abertura residencial de urgência no Centro/Consolação. Atendente no WhatsApp foi super atencioso e o técnico resolveu em 5 minutos.", rating: 5, image: "", ownerReply: "Agilidade e acolhimento no momento de sufoco fazem toda a diferença, Juliana. Conte sempre conosco!" }
];

export const AUTO_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Vinícius R. Fontoura", location: "Mooca - SP", text: "Meu Fox travou a chave no tambor de ignição no estacionamento e não girava de jeito nenhum. O técnico da RM Chaveiro desmontou o contato com calma, alinhou o miolo com peças novas e a chave voltou a virar suave.", rating: 5, image: "", ownerReply: "Desgaste natural no miolo de ignição da linha VW é muito frequente, Vinícius. Preservamos seu miolo original sem precisar trocar o conjunto todo!" },
  { id: 2, name: "Camila B. Zanin", location: "Tatuapé - SP", text: "Perdi a chave do meu HB20 no shopping e não tinha reserva. O chaveiro foi com a van equipada até o local, fez a chave codificada do zero, cortou a lâmina e o carro saiu funcionando perfeitamente.", rating: 5, image: "", ownerReply: "Nossa unidade móvel tem toda a estrutura para gerar a chave completa onde o carro estiver, Camila. Obrigado pela confiança!" },
  { id: 3, name: "Thiago M. Beltrão", location: "Jardins - SP", text: "A chave do meu Honda Civic quebrou dentro do contato bem na hora de ir pro trabalho. O chaveiro extraiu o fragmento com pinça cirúrgica e já fez uma nova cópia automotiva na hora.", rating: 5, image: "", ownerReply: "Evitar a troca forçada da coluna de direção é o foco nesse tipo de serviço, Thiago. Muito obrigado pela recomendação!" },
  { id: 4, name: "Renata C. Pimentel", location: "Vila Mariana - SP", text: "Meu Renegade não reconhecia a chave codificada no painel e não ligava. A RM Chaveiro fez a programação eletrônica direta no local e o motor pegou de primeira.", rating: 5, image: "", ownerReply: "Programação de chave codificada no próprio local evita custos astronômicos com guincho e concessionária, Renata. Conte sempre com a gente!" },
  { id: 5, name: "Leonardo S. Medeiros", location: "Ipiranga - SP", text: "Atendimento rápido para furgão de entregas que parou com problema no contato de partida. Em menos de 40 minutos o carro já estava liberado para trabalhar de novo.", rating: 5, image: "", ownerReply: "Veículo comercial parado é prejuízo na certa, Leonardo! Ficamos felizes em devolver seu furgão à rota rapidamente." },
  { id: 6, name: "Vanessa D. Caldas", location: "Pinheiros - SP", text: "Fiz a cópia da chave automotiva com telecomando para meu Onix Plus. Chaveiro testou a chave codificada, a partida e o alcance do alarme na minha frente. Trabalho de primeira.", rating: 5, image: "", ownerReply: "Testar todos os botões e a partida na hora dá certeza de funcionamento pleno, Vanessa. Valeu pelo retorno!" },
  { id: 7, name: "Gustavo H. Rezende", location: "Santana - SP", text: "Tive um problema na ignição da Ranger que não soltava a chave na posição desligada. O técnico identificou o pino travado e corrigiu o mecanismo no próprio local.", rating: 5, image: "", ownerReply: "Miolos de ignição de caminhonetes exigem bastante técnica na desmontagem, Gustavo. Bom passeio com a Ranger!" },
  { id: 8, name: "Beatriz T. Coimbra", location: "Bela Vista - SP", text: "Chaveiro automotivo muito educado e atencioso. Atendeu no domingo de manhã para resolver uma chave com telecomando que desprogramou após troca de bateria.", rating: 5, image: "", ownerReply: "Estamos prontos 24 horas para qualquer problema com chave automotiva em SP, Beatriz. Muito obrigado pela avaliação!" },
  { id: 9, name: "Marcos F. Brandão", location: "Belém - SP", text: "Excelente serviço de reprogramação de chave de carro importado. Fizeram a codificação para um Peugeot 3008 com equipamento moderno sem nenhum erro no painel.", rating: 5, image: "", ownerReply: "A eletrônica da linha francesa pede equipamentos de ponta atualizados, Marcos. Agradecemos muito a confiança na RM Chaveiro!" },
  { id: 10, name: "Débora L. Albuquerque", location: "República - SP", text: "Precisava com urgência de um chaveiro automotivo no Centro. Chegaram rápido, preço justo sem cobranças abusivas e serviço 100% garantido.", rating: 5, image: "", ownerReply: "Preço transparente e agilidade no trânsito de São Paulo é o nosso compromisso, Débora. Um grande abraço!" }
];

export const ABERTURA_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Bruno K. Nogueira", location: "Mooca - SP", text: "Bati a porta do meu Corolla e a trava elétrica desceu com a chave na ignição e o ar ligado. Chamei a RM Chaveiro e em 15 minutos o técnico chegou e abriu com ferramenta técnica de precisão sem encostar na lataria nem estragar a borracha.", rating: 5, image: "", ownerReply: "Abertura técnica sem qualquer dano ou risco na pintura é nossa especialidade, Bruno. Alívio imediato e serviço limpo!" },
  { id: 2, name: "Sabrina F. Toledo", location: "Tatuapé - SP", text: "Esqueci a bolsa com as chaves dentro do porta-malas do Jeep Compass no estacionamento do mercado. O chaveiro abriu o carro com ferramenta especial em dois minutos. Sensacional!", rating: 5, image: "", ownerReply: "Porta-malas de SUV moderno tranca automaticamente e pega muita gente, Sabrina. Feliz em ter te ajudado tão rápido!" },
  { id: 3, name: "Lucas D. Arantes", location: "Pinheiros - SP", text: "Tranquei a chave dentro de uma Hilux. Um chaveiro anterior queria forçar a moldura da porta com alavanca, recusei na hora. O técnico da RM Chaveiro usou ferramentas técnicas de precisão no miolo e destravou com zero agressão ao veículo.", rating: 5, image: "", ownerReply: "Nunca se deve forçar ou entortar coluna de porta, Lucas! O trabalho profissional é feito exclusivamente pelo miolo da fechadura. Valeu!" },
  { id: 4, name: "Carla P. Benício", location: "Vila Mariana - SP", text: "O carro travou sozinho comigo do lado de fora com o celular e a chave lá dentro. Peguei o telefone de uma loja vizinha, liguei para a RM Chaveiro e o socorro foi inacreditavelmente rápido.", rating: 5, image: "", ownerReply: "Nessas horas de sufoco sem telefone a agilidade conta em dobro, Carla. Que bom que resolvemos tudo em instantes!" },
  { id: 5, name: "Danilo S. Meireles", location: "Santana - SP", text: "Fiquei trancado para fora do meu Honda Civic às 23h num posto da Zona Norte. O chaveiro foi super pontual, uniformizado e abriu com extrema habilidade. Preço certinho como combinado.", rating: 5, image: "", ownerReply: "Plantão noturno 24 horas mantendo o preço orçado sem surpresas é a nossa regra, Danilo. Obrigado pela preferência!" },
  { id: 6, name: "Mariana G. Lacerda", location: "Jardins - SP", text: "Abertura de uma BMW Série 3 que trancou com a chave no console. O sistema de trava dupla alemã é super rígido, mas o profissional dominava totalmente a técnica. Nota dez!", rating: 5, image: "", ownerReply: "Veículos premium exigem ferramentas de precisão milimétrica para destravar os pinos sem forçar o módulo, Mariana. Obrigado!" },
  { id: 7, name: "Felipe V. Goulart", location: "Ipiranga - SP", text: "Tranquei as chaves na caçamba com capota rígida da Toro. O técnico destravou o acesso sem nenhum arranhão na maçaneta. Muito profissional.", rating: 5, image: "", ownerReply: "Cuidado total com a pintura e travas elétricas da caçamba, Felipe. Tamo junto sempre que precisar!" },
  { id: 8, name: "Monique T. Sanches", location: "Bela Vista - SP", text: "Meu cachorro bateu a pata na trava do carro no posto e trancou tudo com a chave dentro. Chamei em pânico e a equipe da RM Chaveiro tratou com prioridade máxima, chegaram voando.", rating: 5, image: "", ownerReply: "Com pet ou criança dentro a chamada entra como prioridade zero na nossa rota, Monique! Que alívio que tudo deu certo!" },
  { id: 9, name: "Cristiano M. Damasceno", location: "Consolação - SP", text: "Chave de furgão Ducato trancada no baú de carga durante entrega no Centro de SP. Se não abrisse rápido perderia todo o roteiro. O técnico foi nota 10, abriu em 3 minutos.", rating: 5, image: "", ownerReply: "Sabemos o quanto o tempo de quem faz transporte é sagrado, Cristiano. Bom trabalho e boas entregas pra você!" },
  { id: 10, name: "Aline B. Prado", location: "Belém - SP", text: "Excelente serviço de abertura automotiva. Chaveiro educado, ágil e explicou como funciona a técnica de abertura limpa sem riscos. Recomendo para toda São Paulo!", rating: 5, image: "", ownerReply: "Agradecemos muito pelo carinho e recomendação, Aline! Conte com a RM Chaveiro 24 horas." }
];

export const CHAVES_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Denis C. Valente", location: "Mooca - SP", text: "Perdi a chave codificada do meu Cruze e não tinha cópia reserva. O chaveiro da RM veio até o condomínio, leu o segredo pela fechadura, cortou a lâmina em equipamento de precisão computadorizado e programou a chave pronta na hora. Serviço de cinema!", rating: 5, image: "", ownerReply: "Confeccionar a chave codificada completa do zero sem mexer nos módulos originais é nossa especialidade, Denis. Muito obrigado!" },
  { id: 2, name: "Clarice M. Figueiredo", location: "Tatuapé - SP", text: "Fiz a cópia codificada do meu Sandero Stepway. O chaveiro testou a chave codificada e a partida na minha frente antes de entregar. Muita transparência.", rating: 5, image: "", ownerReply: "Demonstrar o teste e a partida da chave dá 100% de garantia ao cliente, Clarice. Agradecemos sua avaliação!" },
  { id: 3, name: "Otávio B. Macedo", location: "Centro de SP", text: "O chip da chave do meu Palio desprogramou após a bateria zerar. O carro dava partida e morria logo em seguida. O técnico fez a reprogramação completa da chave codificada no próprio carro em 15 minutos.", rating: 5, image: "", ownerReply: "Quedas bruscas de bateria podem desconfigurar o código da chave, Otávio. Chave codificada pronta na hora sem complicação!" },
  { id: 4, name: "Juliana S. Cavalcanti", location: "Pinheiros - SP", text: "Fiz a chave codificada reserva do Toyota Yaris no estacionamento do meu trabalho. Preço muito melhor do que o da autorizada e com o mesmo acabamento original.", rating: 5, image: "", ownerReply: "Padrão de fábrica sem o custo abusivo de concessionária é o nosso compromisso, Juliana. Boa rodagem!" },
  { id: 5, name: "Caio E. Belisário", location: "Vila Mariana - SP", text: "A lâmina pantográfica da minha Ford Ranger estava com os dentes gastos e emperrava no tambor. Fizeram a leitura óptica do código original e cortaram uma lâmina nova perfeita.", rating: 5, image: "", ownerReply: "O corte computadorizado de alta precisão restaura o encaixe de fábrica da lâmina, Caio. Ficou zerada!" },
  { id: 6, name: "Larissa F. Mendonça", location: "Santana - SP", text: "Atendimento impecável para codificação de chave de um Peugeot 208. Programaram a chave codificada completa com telecomando diretamente no carro em meia hora.", rating: 5, image: "", ownerReply: "A programação profissional sem desmontar peças do veículo garante que o carro fique 100% original, Larissa. Valeu!" },
  { id: 7, name: "Milton R. Castanho", location: "Jardins - SP", text: "Excelente trabalho na chave codificada da minha Amarok. O corte correu como manteiga na ignição e o painel reconheceu na hora sem nenhuma luz de advertência.", rating: 5, image: "", ownerReply: "A linha Volkswagen recente pede tecnologia de ponta e alta precisão, Milton. Prazer em atendê-lo!" },
  { id: 8, name: "Natália G. Telles", location: "Ipiranga - SP", text: "Fiz uma cópia codificada com comando de alarme para o meu Hyundai HB20. Funciona perfeitamente de longe e a partida é imediata. Super recomendo a RM Chaveiro.", rating: 5, image: "", ownerReply: "Trabalhamos apenas com placas e chips de primeira linha para durabilidade e alcance máximos, Natália. Muito obrigado!" },
  { id: 9, name: "Rodrigo P. Dornelles", location: "Perdizes - SP", text: "Perdi as chaves no parque e a RM Chaveiro me socorreu em um domingo à tarde. Fez todo o processo da chave codificada feita do zero no local. Me salvou de verdade.", rating: 5, image: "", ownerReply: "Nosso laboratório móvel está equipado para resolver perdas totais de chaves codificadas em qualquer canto de SP, Rodrigo. Abraço!" },
  { id: 10, name: "Helena B. Naves", location: "Bela Vista - SP", text: "Atendimento rápido, técnico super capacitado e muito respeitoso. A chave codificada do meu Fiat Pulse ficou idêntica à que veio da montadora.", rating: 5, image: "", ownerReply: "Entregar a chave no mesmo nível de acabamento e confiabilidade de fábrica é nossa meta diária, Helena. Obrigado pelo carinho!" }
];

export const MOTO_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Murilo S. Coimbra", location: "Mooca - SP", text: "Perdi o controle de presença da minha Honda PCX e não tinha a etiqueta com o código de 9 dígitos. A RM Chaveiro fez a leitura direta da central SCU da moto na minha garagem e programou um novo controle original sem precisar trocar peças caras.", rating: 5, image: "", ownerReply: "Gravar a Smart Key da PCX direto na memória do módulo SCU economiza milhares de reais em relação à concessionária, Murilo! Aproveite a scooter!" },
  { id: 2, name: "Rafael T. Castanho", location: "Tatuapé - SP", text: "A chave da minha BMW R 1250 GS entortou no bocal do tanque no posto de gasolina. O chaveiro extraiu sem riscar o alumínio do bocal e já fez uma chave codificada nova com chip pronta para rodar.", rating: 5, image: "", ownerReply: "O bocal de tanque de moto exige ferramenta cirúrgica para não deixar marcas na peça de alumínio, Rafael. Boa viagem com a BMW!" },
  { id: 3, name: "Vinícius M. Telles", location: "Vila Mariana - SP", text: "A smart key da minha Yamaha NMAX parou de ser reconhecida pelo botão seletor de ignição. O técnico mediu a frequência, calibrou a recepção e o seletor voltou a acender na hora.", rating: 5, image: "", ownerReply: "Sincronizar a antena de proximidade da NMAX é fundamental para a ignição rodar suave, Vinícius. Grande abraço!" },
  { id: 4, name: "Danilo P. Naves", location: "Santana - SP", text: "Fiz a cópia codificada da chave com chip HISS da minha Honda CB 650R. O chaveiro usou scanner dedicado de moto e fez o pareamento sem cortar nenhum fio da fiação original.", rating: 5, image: "", ownerReply: "Manter a originalidade do chicote elétrico do sistema HISS da Honda é primordial, Danilo. Agradecemos muito a confiança!" },
  { id: 5, name: "Gabriel R. Belisário", location: "Pinheiros - SP", text: "Quebrei a chavinha dentro da trava do baú Givi da minha moto no meio do trânsito com a minha capa de chuva presa lá dentro. O técnico retirou o pedaço em 5 minutos e já fez outra chave pelo segredo.", rating: 5, image: "", ownerReply: "Baú travado em dia de chuva em SP é o pior pesadelo do motociclista, Gabriel! Feliz em ter resolvido rápido!" },
  { id: 6, name: "Leonardo F. Prado", location: "Ipiranga - SP", text: "Perdi a chave da Yamaha Lander 250. O chaveiro confeccionou a chave nova pelo segredo do miolo de ignição sem precisar desmontar toda a frente da moto.", rating: 5, image: "", ownerReply: "Fazer a chave direto pelo miolo poupa desmontagens desnecessárias e preserva a moto intacta, Leonardo. Valeu pelo retorno!" },
  { id: 7, name: "André L. Medeiros", location: "Jardins - SP", text: "Cópia da chave de presença Smart Key para Yamaha XMAX 250. Testamos o destravamento do porta-capacetes, abertura do tanque e partida. Tudo funcionando 100%.", rating: 5, image: "", ownerReply: "A XMAX integra vários acionamentos na presença. Testar cada solenóide é padrão obrigatório, André. Muito obrigado!" },
  { id: 8, name: "Thiago B. Queiroz", location: "Bela Vista - SP", text: "Excelente atendimento para Kawasaki Ninja ZX-6R. Fizeram a codificação do chip com o maior cuidado com a mesa superior de alumínio polido. Nota dez!", rating: 5, image: "", ownerReply: "Mesa de esportiva não pode sofrer nenhum risco de ferramenta, Thiago. Cuidamos como se fosse nossa. Tamo junto!" },
  { id: 9, name: "Bruno C. Brandão", location: "Belém - SP", text: "Miolo da ignição da Honda Titan 160 emperrou com poeira da rua. O técnico limpou com ultrassom, restaurou o miolo com peças novas e lubrificou. Ficou macio demais.", rating: 5, image: "", ownerReply: "Chuva e fuligem da cidade travam o miolo da moto, Bruno. A revisão deixou o contato novo!" },
  { id: 10, name: "Felipe M. Siqueira", location: "Consolação - SP", text: "Atendimento rápido no meio da minha rota de entregas. A chave entortou no contato e a RM Chaveiro me atendeu na calçada e resolveu em 20 minutos. Recomendo para todos os motoboys!", rating: 5, image: "", ownerReply: "Sabemos o valor do minuto de quem vive em duas rodas em SP, Felipe. Muito sucesso e segurança nas entregas sempre!" }
];

export const CANIVETE_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Alexandre B. Fagundes", location: "Mooca - SP", text: "A mola da chave canivete do meu Fox estourou e a lâmina ficava solta rasgando meus bolsos. A RM Chaveiro trocou o mecanismo da carcaça e o botão de acionamento em 10 minutos. O clique do disparo ficou super firme!", rating: 5, image: "", ownerReply: "Mecanismo retrátil frouxo incomoda demais no bolso, Alexandre. A nova carcaça reforçada garante pressão perfeita no disparo!" },
  { id: 2, name: "Patrícia R. Antunes", location: "Tatuapé - SP", text: "Minha chave original do Gol G6 era aquela comum sem botões. Fiz a adaptação para modelo canivete cromado com telecomando na RM Chaveiro. O carro parece outro de tão moderno!", rating: 5, image: "", ownerReply: "A chave canivete traz uma sensação totalmente diferente de sofisticação e conforto, Patrícia. Ficou linda demais!" },
  { id: 3, name: "Marcelo G. Guedes", location: "Bela Vista - SP", text: "Os botões de borracha da minha chave canivete do Onix estavam todos rasgados de tanto apertar. Fizeram a troca da carcaça externa aproveitando minha placa e o chip original. Economizei muito dinheiro.", rating: 5, image: "", ownerReply: "Preservar a placa eletrônica e trocar apenas a carcaça física evita gastos desnecessários, Marcelo. Valeu pela confiança!" },
  { id: 4, name: "Cláudia V. Valente", location: "Vila Mariana - SP", text: "A lâmina da chave canivete do Civic entortou quando forcei o porta-malas. Eles cortaram uma nova lâmina milimétrica e montaram no canivete. Ficou perfeitamente alinhada.", rating: 5, image: "", ownerReply: "O corte com ângulo preciso evita atrito no segredo do miolo, Cláudia. Muito obrigado pela recomendação!" },
  { id: 5, name: "Guilherme T. Prado", location: "Pinheiros - SP", text: "Fiz uma chave canivete reserva completa com alarme para o meu Renegade. O plástico da carcaça tem uma pegada emborrachada premium e excelente durabilidade.", rating: 5, image: "", ownerReply: "Trabalhamos somente com carcaças automotivas de plástico reforçado de alta durabilidade, Guilherme. Grande abraço!" },
  { id: 6, name: "Simone M. Barreto", location: "Santana - SP", text: "A chave canivete caiu no asfalto e parou de piscar a luzinha e de destrancar as portas. O chaveiro abriu, consertou o botão na placa e resolveu na hora por um preço super justo.", rating: 5, image: "", ownerReply: "Conserto de circuito de telecomando sempre que possível em vez de condenar a chave inteira, Simone. Ficamos felizes em ajudar!" },
  { id: 7, name: "Henrique D. Bastos", location: "Jardins - SP", text: "Em menos de 30 minutos a RM Chaveiro cortou a lâmina, programou o alarme e me entregou a chave canivete da minha Amarok pronta com garantia. Serviço ágil e impecável.", rating: 5, image: "", ownerReply: "Agilidade com acabamento de excelência é a nossa assinatura, Henrique. Valeu pelo retorno positivo!" },
  { id: 8, name: "Renata L. Lemos", location: "Ipiranga - SP", text: "A carcaça da chave canivete do meu Peugeot 208 estava toda esfarelando. Fizeram a substituição por uma carcaça moderna com botões rígidos que não furam com unha.", rating: 5, image: "", ownerReply: "As carcaças com botões rígidos reforçados são ideais para acabar com o desgaste de unhas, Renata. Vai durar muito tempo!" },
  { id: 9, name: "Júlio C. Mattos", location: "Consolação - SP", text: "Excelente custo-benefício para chave canivete de Renault Duster. Muito mais em conta que o valor que a agência orçou e o telecomando responde de muito longe.", rating: 5, image: "", ownerReply: "Entregar alcance superior e qualidade com valor justo é o nosso compromisso, Júlio. Conte sempre conosco!" },
  { id: 10, name: "Aline F. Portela", location: "Belém - SP", text: "Serviço honesto e impecável. Cheguei achando que teria que comprar uma chave nova, mas o técnico apenas trocou a lâmina e o botão de acionamento do meu canivete. Atendimento nota mil.", rating: 5, image: "", ownerReply: "A transparência e a honestidade são nossos maiores valores, Aline. Um grande abraço de toda a equipe da RM Chaveiro!" }
];

export const PRESENCIAL_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Fernando M. Queiroz", location: "Mooca - SP", text: "Perdi a Smart Key de presença do meu Corolla Cross e o carro estava travado na garagem. A RM Chaveiro veio até aqui com o equipamento de diagnóstico, programou a nova chave presencial no sistema original da Toyota e desabilitou a chave perdida por segurança.", rating: 5, image: "", ownerReply: "Bloquear a chave perdida na central do veículo é fundamental para a tranquilidade da sua família, Fernando. Corolla Cross pronto para rodar!" },
  { id: 2, name: "Tatiana R. Montalvão", location: "Jardins - SP", text: "O botão Start/Stop do meu Jeep Compass não reconhecia a chave de presença e dava mensagem de chave não detectada no painel. O técnico veio até os Jardins, diagnosticou a chave de presença e fez a sincronização completa na hora.", rating: 5, image: "", ownerReply: "Sistemas Keyless modernos são muito sensíveis a interferências e calibração de sinal, Tatiana. Que bom que resolvemos no próprio local!" },
  { id: 3, name: "Lucas E. Canto", location: "Vila Mariana - SP", text: "Fiz uma cópia da chave presencial da minha BMW 320i. O técnico usou equipamento profissional diretamente no veículo sem desmontar absolutamente nada do painel do carro. Equipamento de ponta!", rating: 5, image: "", ownerReply: "Respeitar a integridade dos módulos e da garantia do veículo alemão é nossa prioridade absoluta, Lucas. Desfrute da sua BMW!" },
  { id: 4, name: "Bianca V. Fontenele", location: "Pinheiros - SP", text: "A chave presencial da minha Tracker molhou acidentalmente e parou de funcionar a aproximação. A equipe da RM Chaveiro desoxigenou a placa eletrônica e reprogramou a função de presença no mesmo dia.", rating: 5, image: "", ownerReply: "Recuperar a placa logo após contato com líquido evita a queima definitiva dos circuitos de rádio frequência, Bianca. Valeu pelo retorno!" },
  { id: 5, name: "Márcio D. Pinheiro", location: "Tatuapé - SP", text: "Programação de chave presencial para Nissan Kicks no local. A maçaneta de aproximação e o botão de ignição voltaram a operar lisinho como se tivesse acabado de sair da concessionária.", rating: 5, image: "", ownerReply: "Manter todas as funções de abertura pelo toque da maçaneta e partida no botão é nosso padrão de entrega, Márcio. Abraço!" },
  { id: 6, name: "Priscila A. Alencar", location: "Santana - SP", text: "Precisava de uma segunda chave presencial para o Jeep Renegade para revezar no dia a dia. Atendimento super pontual, chaveiro muito atencioso e cortou a lâmina de emergência oculta com perfeição.", rating: 5, image: "", ownerReply: "A lâmina mecânica de emergência dentro da Smart Key nunca pode ser esquecida caso a bateria do carro arrie, Priscila! Muito obrigado!" },
  { id: 7, name: "Ricardo V. Valente", location: "Ipiranga - SP", text: "Cópia de Smart Key para Ford Ranger Storm. Sistema de presença complexo, mas o técnico da RM Chaveiro dominou todo o processo no computador e entregou tudo 100% testado.", rating: 5, image: "", ownerReply: "As novas picapes têm protocolos de criptografia bem exigentes, Ricardo. Sempre mantemos nossos softwares atualizados!" },
  { id: 8, name: "Lilian P. Peixoto", location: "Bela Vista - SP", text: "Excelente orçamento para chave presencial de Audi Q3. Na concessionária queriam 30 dias úteis e um valor abusivo. A RM Chaveiro fez no mesmo dia na porta da minha casa.", rating: 5, image: "", ownerReply: "Praticidade e rapidez com economia real para veículos importados, Lilian. Agradecemos muito a sua recomendação!" },
  { id: 9, name: "Diego B. Ribeiro", location: "Consolação - SP", text: "Atendimento rápido no sábado à tarde para codificação de chave presencial de Honda HR-V. O técnico testou a distância de travamento e o Start-Stop na minha frente.", rating: 5, image: "", ownerReply: "Nosso plantão móvel atende aos finais de semana com toda a estrutura necessária para Smart Keys, Diego. Tamo junto!" },
  { id: 10, name: "Roberta C. Vasconcelos", location: "Belém - SP", text: "Chave de presença para Volkswagen T-Cross feita com extrema rapidez. Chave idêntica à de fábrica, acabamento pesado e resposta imediata na ignição. Super recomendo a RM Chaveiro!", rating: 5, image: "", ownerReply: "Padrão OEM de primeira linha para que sua experiência de uso seja perfeita, Roberta. Um grande abraço de toda a equipe!" }
];

export const FECHADURAS_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Marcos A. Penteado", location: "Mooca - SP", text: "Contratei a RM Chaveiro para instalar uma fechadura digital biométrica com senha e tag da Intelbras na minha porta de entrada de madeira maciça. A fresagem ficou perfeita, sem lascar a madeira, e ele cadastrou todas as digitais da família com paciência.", rating: 5, image: "", ownerReply: "Instalação de fechadura eletrônica em madeira nobre exige esquadro e acabamento milimétrico, Marcos. Que vocês aproveitem toda a comodidade!" },
  { id: 2, name: "Helena G. Guimarães", location: "Tatuapé - SP", text: "Aluguei um apartamento no Tatuapé e troquei os segredos das duas fechaduras da porta social no mesmo dia da entrega das chaves. O chaveiro foi super pontual e me entregou as cópias lacradas.", rating: 5, image: "", ownerReply: "Trocar o miolo ao assumir um novo imóvel é o primeiro passo de segurança, Helena. Obrigado por escolher a RM Chaveiro!" },
  { id: 3, name: "Renato F. Farias", location: "Belém - SP", text: "A fechadura do portão de ferro social da vila travou de vez e ninguém entrava. Chamei a RM Chaveiro e em 20 minutos o técnico trocou a fechadura de sobrepor por uma reforçada da Stam com cilindro novo.", rating: 5, image: "", ownerReply: "Portões sociais com alto fluxo precisam de fechaduras resistentes e batente bem ajustado, Renato. Ficou show de bola!" },
  { id: 4, name: "Daniela F. Frota", location: "Vila Mariana - SP", text: "Instalação de fechadura digital de embutir com aplicativo de celular e reconhecimento facial. O técnico dominou todas as configurações do aplicativo e explicou cada detalhe do funcionamento.", rating: 5, image: "", ownerReply: "A tecnologia precisa ser simples e prática para o dia a dia da casa, Daniela. Foi um prazer auxiliá-la na configuração!" },
  { id: 5, name: "Eduardo B. Bittencourt", location: "Pinheiros - SP", text: "Troquei o miolo convencional da porta do meu escritório por um cilindro multiponto europeu de alta segurança com proteção avançada contra tentativas de violação e arrombamento. Trabalho limpo e técnico.", rating: 5, image: "", ownerReply: "Cilindros de perfil multiponto elevam o padrão de segurança patrimonial a outro patamar, Eduardo. Grande abraço!" },
  { id: 6, name: "Carla S. Mendes", location: "Jardins - SP", text: "A maçaneta da minha porta quebrou internamente e a lingueta travou no batente. O técnico da RM Chaveiro fez a abertura limpa e já substituiu a máquina da fechadura por uma nova no mesmo atendimento.", rating: 5, image: "", ownerReply: "Ter peças de reposição de pronta entrega no carro oficina permite resolver o conserto na hora, Carla. Muito obrigado pelo feedback!" },
  { id: 7, name: "Luiz F. Salgado", location: "Santana - SP", text: "Perdi o chaveiro na rua e solicitei a troca de segredo de 3 fechaduras tetra da minha casa. Preço super justo, serviço limpo e com garantia. Recomendo com certeza.", rating: 5, image: "", ownerReply: "Modificar o segredo interno do miolo é muito mais econômico do que trocar as três fechaduras inteiras, Luiz. Conte sempre conosco!" },
  { id: 8, name: "Patrícia R. Rezende", location: "Ipiranga - SP", text: "Instalaram uma trava auxiliar tetra extra na parte superior da minha porta pivotante. Furação cirúrgica e o alinhamento com a contra-testa ficou suave, sem raspar nada.", rating: 5, image: "", ownerReply: "Portas pivotantes pesadas precisam de contra-testa perfeitamente centrada para a chave girar macia, Patrícia. Agradecemos a preferência!" },
  { id: 9, name: "Sérgio M. Munhoz", location: "Bela Vista - SP", text: "Fechadura antiga da porta social estava emperrando há meses até que não virava mais a chave. O técnico desmontou, fez uma revisão completa nas travas internas e deixou nova.", rating: 5, image: "", ownerReply: "A manutenção preventiva salva o mecanismo e evita o risco de você ficar trancado do lado de fora, Sérgio. Um abraço!" },
  { id: 10, name: "Aline V. Vasconcelos", location: "Consolação - SP", text: "Pontualidade britânica, chaveiro uniformizado e com todas as ferramentas necessárias para trocar a fechadura do meu apartamento. Serviço nota 10 com emissão de nota e garantia.", rating: 5, image: "", ownerReply: "Profissionalismo, respeito ao horário e garantia são compromissos inegociáveis na RM Chaveiro, Aline. Muito obrigado pela recomendação!" }
];

export const STATS: Stat[] = [
  { id: 1, value: "Centenas", label: "de Clientes Atendidos", icon: Key },
  { id: 2, value: "Qualidade", label: "e Profissionalismo", icon: Shield },
  { id: 3, value: "5.0", label: "Avaliação Média", icon: Star },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Quebrei a chave, consigo atendimento agora?",
    answer: "Sim — nossos equipamentos são de última geração, proporcionando rapidez e qualidade no serviço imediato."
  },
  {
    question: "Vai danificar a porta?",
    answer: "Utilizamos ferramentas de precisão para realizar uma abertura limpa, sem riscos ou danos à estrutura."
  },
  {
    question: "Vocês atendem perto de mim?",
    answer: "Atendimento ágil — estamos estrategicamente localizados para chegar rápido em São Paulo capital e toda a região."
  },
  {
    question: "Abertura de carros também?",
    answer: "Sim, veículos nacionais e importados com equipamentos especializados e abertura técnica."
  }
];

export const MOTO_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Perdi a chave da moto, o que fazer?",
    answer: "O primeiro passo é não forçar a ignição ou o guidão para evitar danos. Um chaveiro especializado pode avaliar o modelo da moto e confeccionar uma nova chave, mesmo sem cópia, mediante verificação de propriedade do veículo."
  },
  {
    question: "Tem como fazer chave de moto sem cópia ou reserva?",
    answer: "Sim, é possível. A nova chave é feita com precisão e, em motos modernas, também realizamos a programação da chave codificada no próprio local para ligar de primeira."
  },
  {
    question: "Quanto custa para fazer uma chave de moto?",
    answer: "O valor varia conforme marca, modelo, ano e tipo de chave (simples, codificada, canivete ou presença Smart Key). Fazemos seu orçamento imediato via WhatsApp sem compromisso."
  },
  {
    question: "Chave codificada de moto, como funciona?",
    answer: "A chave codificada possui proteção eletrônica de segurança. Sem essa programação correta, a moto não dá partida. Nosso técnico faz a sincronização e o teste na hora para você sair rodando."
  },
  {
    question: "Perdi a chave da moto e não tenho reserva, tem solução?",
    answer: "Sim. Criamos uma nova chave do zero no local e, para sua total segurança, desprogramamos as chaves antigas perdidas para que ninguém consiga utilizá-las."
  },
  {
    question: "Dá para destravar o guidão sem a chave da moto?",
    answer: "O destravamento deve ser feito por um chaveiro profissional com técnica para não forçar nem arranhar as peças da moto, confeccionando a nova chave no local."
  },
  {
    question: "A chave quebrou na ignição da moto, resolve?",
    answer: "Sim! Retiramos o pedaço quebrado sem danificar o miolo da ignição e já entregamos uma nova chave testada e funcionando na hora."
  },
  {
    question: "A moto não reconhece a chave codificada, tem conserto?",
    answer: "Sim. O técnico testa a chave e o sistema de partida da moto no próprio local, realizando a reprogramação necessária para o motor voltar a ligar perfeitamente."
  },
  {
    question: "Troca de segredo ou miolo de ignição de moto é possível?",
    answer: "Sim. Em caso de desgaste natural, perda de todas as chaves ou tentativa de violação, refazemos o segredo ou trocamos o miolo com novas chaves prontas."
  },
  {
    question: "Chave presencial (Smart Key / Keyless) de moto tem conserto ou programação?",
    answer: "Sim! Cópia, programação e conserto de chave presencial para scooters e motos de alta cilindrada (PCX, ADV, NMAX, XMAX, BMW, etc.) com atendimento ágil no local."
  },
  {
    question: "Codificação de controle remoto de moto funciona em qualquer modelo?",
    answer: "Atendemos os principais sistemas com controle de presença e alarme, efetuando a programação e teste com equipamento moderno."
  },
  {
    question: "Vocês fazem chave para motos de diversas marcas?",
    answer: "Sim, atendemos marcas como Honda, Yamaha, BMW Motorrad, Harley-Davidson, KTM, Ducati, Kawasaki e Triumph, desde chaves convencionais até chaves de presença Smart Key."
  },
  {
    question: "Instalação de alarme para moto interfere na chave original?",
    answer: "Quando instalado corretamente, o alarme não interfere na codificação da chave. Sistemas confiáveis como os da Positron podem ser integrados mantendo a originalidade do funcionamento."
  },
  {
    question: "Perdi a chave do tanque da moto, precisa trocar tudo?",
    answer: "Nem sempre. Em muitos casos é possível abrir tecnicamente o tanque e confeccionar uma nova chave compatível com o segredo da fechadura, evitando a troca completa do conjunto."
  },
  {
    question: "Chave de moto canivete ou presencial vale a pena?",
    answer: "Depende do uso e do modelo da moto. Essas chaves oferecem praticidade e tecnologia, mas exigem programação correta e manutenção adequada para um funcionamento seguro."
  },
  {
    question: "Atendimento de chaveiro de moto pode ser feito no local?",
    answer: "Sim, muitos serviços como perda total de chave, cópia, codificação, extração de chave quebrada e diagnóstico eletrônico podem ser realizados no local, conforme análise do veículo e do sistema de segurança."
  }
];


export const AUTOMOTIVO_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Perdi todas as chaves do carro, preciso chamar guincho?",
    answer: "Não precisa de guincho. Nossa unidade móvel vai até o local onde o veículo está parado em São Paulo Capital para confeccionar a nova chave original com garantia."
  },
  {
    question: "As chaves automotivas confeccionadas são originais e têm garantia?",
    answer: "Sim. Trabalhamos com chaves originais com garantia e realizamos o teste completo de partida, travas elétricas e alarme na sua frente antes de concluir o atendimento."
  },
  {
    question: "Vocês atendem carros nacionais e importados?",
    answer: "Sim. Atendemos Volkswagen, Chevrolet, Fiat, Ford, Hyundai, Honda, Toyota, Jeep, Renault, Nissan, Peugeot, Citroën, Kia, Mitsubishi, BMW, Mercedes-Benz, Audi, Volvo e diversas outras marcas."
  },
  {
    question: "Qual a vantagem de chamar a RM Chaveiro em vez da concessionária?",
    answer: "Você evita o custo de guincho, não fica dias sem o carro, recebe chave original com garantia e paga um valor muito mais justo com orçamento transparente pelo WhatsApp."
  },
  {
    question: "O chaveiro automotivo atende 24 horas inclusive finais de semana?",
    answer: "Sim. Nosso plantão automotivo funciona 24 horas por dia, 7 dias por semana, incluindo madrugadas, domingos e feriados em toda São Paulo Capital."
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Aceitamos Pix, cartão de crédito (com opção de parcelamento), cartão de débito e dinheiro."
  }
];

export const ABERTURA_FAQ_ITEMS: FaqItem[] = [
  {
    question: "A abertura do veículo risca a pintura ou estraga a borracha da porta?",
    answer: "Não. Utilizamos ferramentas técnicas de precisão que destravam o carro sem forçar a coluna da porta, preservando 100% a pintura, os vidros e a vedação original."
  },
  {
    question: "Esqueci a chave dentro do porta-malas trancado, vocês conseguem abrir?",
    answer: "Sim. Realizamos a abertura técnica de cabine e porta-malas para carros sedãs, hatches, SUVs, picapes e importados sem causar danos ao veículo."
  },
  {
    question: "Vocês abrem carros importados com sistema de trava dupla?",
    answer: "Sim. Temos ferramental especializado para veículos premium com trava dupla de segurança, como BMW, Mercedes-Benz, Audi, Jeep, Volvo e Land Rover."
  },
  {
    question: "Preciso provar que o veículo é meu para fazer a abertura?",
    answer: "Sim, por segurança solicitamos a identificação do proprietário ou responsável (documento do veículo ou CNH) para realizar o destravamento."
  },
  {
    question: "Atendem abertura de carro de madrugada ou em estacionamento de shopping?",
    answer: "Sim. Atendemos 24 horas em residências, vias públicas, empresas e estacionamentos de shoppings ou mercados em toda São Paulo Capital."
  },
  {
    question: "Como funciona o orçamento para abertura de carro?",
    answer: "Basta informar o modelo do veículo e a sua região pelo WhatsApp ou telefone. Passamos o orçamento exato na hora, sem surpresas."
  }
];

export const CODIFICADA_FAQ_ITEMS: FaqItem[] = [
  {
    question: "A chave codificada feita pela RM Chaveiro é original?",
    answer: "Sim. Trabalhamos com chaves codificadas originais com garantia e teste completo na hora, garantindo partida imediata e funcionamento perfeito do alarme e das travas."
  },
  {
    question: "Perdi a única chave codificada do carro, consigo fazer outra sem reserva?",
    answer: "Sim. Mesmo em perda total, confeccionamos a nova chave codificada e descadastramos a chave perdida do sistema do carro para sua total segurança."
  },
  {
    question: "Quanto custa para fazer uma chave codificada?",
    answer: "O valor depende da marca, modelo, ano e tipo de sistema do veículo. Envie o modelo do seu carro no WhatsApp e receba o orçamento exato na hora."
  },
  {
    question: "Preciso levar o carro de guincho até uma oficina ou concessionária?",
    answer: "Não. Nossa equipe móvel vai até onde o veículo está estacionado em São Paulo Capital, economizando guincho e dias de espera."
  },
  {
    question: "A chave codificada funciona com o alarme original de fábrica?",
    answer: "Sim. Configuramos tanto o chip transponder da partida quanto o telecomando das travas elétricas e alarme original."
  },
  {
    question: "Quais marcas de veículos vocês atendem para chave codificada?",
    answer: "Atendemos praticamente todas as marcas nacionais e importadas: VW, GM/Chevrolet, Fiat, Ford, Hyundai, Honda, Toyota, Jeep, Nissan, Renault, Peugeot, Citroën, Kia, Mitsubishi, BMW, Audi e Mercedes."
  }
];

export const CANIVETE_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Posso transformar minha chave comum em chave canivete?",
    answer: "Sim. Na maioria dos modelos é possível converter a chave simples ou com controle separado em uma chave canivete integrada, mantendo toda a segurança e praticidade."
  },
  {
    question: "A chave canivete tem garantia?",
    answer: "Sim. Trabalhamos com chaves canivete de padrão original com garantia e testamos o corte da lâmina, a partida e todos os botões na sua frente."
  },
  {
    question: "Minha chave canivete quebrou a carcaça ou a mola, precisa fazer uma nova?",
    answer: "Nem sempre. Se a placa eletrônica e o chip estiverem intactos, fazemos a troca apenas da carcaça e dos botões desgastados com ótimo custo-benefício."
  },
  {
    question: "Vocês fazem cópia de chave canivete como reserva?",
    answer: "Sim. Fazer uma chave canivete reserva evita transtornos e custos maiores em caso de perda ou quebra da chave principal."
  },
  {
    question: "O atendimento para chave canivete pode ser feito no meu endereço?",
    answer: "Sim. Atendemos com unidade móvel em toda São Paulo Capital — na sua casa, trabalho ou estacionamento."
  }
];

export const PRESENCIAL_FAQ_ITEMS: FaqItem[] = [
  {
    question: "A chave presencial (Smart Key) é original e mantém o botão Start/Stop?",
    answer: "Sim. Trabalhamos com chaves presenciais originais com garantia, mantendo 100% das funções de aproximação, botão Start/Stop, travamento das portas e abertura do porta-malas."
  },
  {
    question: "Perdi minha chave presencial, consigo resolver sem guincho?",
    answer: "Sim. Nossa unidade móvel vai até o local onde o carro está parado em São Paulo Capital para confeccionar a nova Smart Key e desativar a chave perdida."
  },
  {
    question: "Vocês também fazem o corte da lâmina de emergência interna?",
    answer: "Sim. A lâmina mecânica que fica embutida dentro da chave presencial é cortada com precisão para você abrir a porta manualmente caso a bateria descarregue."
  },
  {
    question: "Vale a pena fazer uma chave presencial reserva?",
    answer: "Com certeza. Ter uma cópia reserva pronta evita ficar parado em emergências e sai muito mais econômico do que confeccionar uma chave em caso de perda total."
  },
  {
    question: "Quais marcas com chave de presença vocês atendem?",
    answer: "Atendemos Jeep, Honda, Toyota, Hyundai, Nissan, Volkswagen, Chevrolet, Fiat, Ford, BYD, Caoa Chery, BMW, Mercedes-Benz, Audi, Volvo e diversas outras marcas."
  }
];

export const FECHADURAS_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Acabei de me mudar, preciso trocar a fechadura inteira ou só o segredo?",
    answer: "Na maioria dos casos basta trocar o cilindro (miolo) ou alterar o segredo, mantendo o acabamento original da sua porta com segurança total e economia."
  },
  {
    question: "Vocês instalam fechaduras digitais e eletrônicas?",
    answer: "Sim. Fazemos a instalação técnica de fechaduras digitais de embutir e de sobrepor em portas de madeira, alumínio ou vidro, com acabamento limpo e alinhamento perfeito."
  },
  {
    question: "Trabalham com fechadura tetra e multiponto de alta segurança?",
    answer: "Sim. Instalamos, consertamos e trocamos segredos de fechaduras tetra, travas auxiliares e fechaduras multiponto para casas, apartamentos e comércios."
  },
  {
    question: "A chave quebrou dentro da fechadura, precisa trocar tudo?",
    answer: "Na maioria das vezes não. Extraímos o pedaço quebrado com ferramenta técnica sem danificar o cilindro e, se precisar, já fazemos novas cópias."
  },
  {
    question: "Vocês fazem abertura de porta residencial 24 horas?",
    answer: "Sim. Atendemos emergências 24 horas em toda São Paulo Capital para abertura de portas residenciais e comerciais sem danificar a madeira ou o batente."
  }
];
