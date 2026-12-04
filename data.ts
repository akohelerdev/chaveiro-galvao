import { Key, Car, Wrench, Shield, Home, Clock, MapPin, Star, Bike, Unlock, ShieldCheck } from 'lucide-react';
import { ServiceItem, Testimonial, Stat, FaqItem } from './types';


export const COMPANY_INFO = {
  name: "Chaveiro Galvão",
  whatsapp: "5511928293017",
  phone: "11 92829-3017",
  address: "",
  neighborhood: "São Paulo - SP",
  city: "São Paulo - SP",
  region: "São Paulo - SP",
  addressLink: "https://share.google/wipJmq4UoM7ONl9Ms",
  whatsappMessage: "Olá, vim do site e preciso de um serviço de chaveiro.",
  logo: "/logo.png"
};

export const TATUAPE_WHATSAPP_MESSAGE = "Olá! Gostaria de um serviço de chaveiro no Tatuapé, pode me ajudar agora?";

export const ROUTES = {
  HOME: '/',
  CHAVEIRO_TATUAPE: '/chaveiro-tatuape',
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
  "/assets/aistudio/chaveiro_automotivo_d128a69e.webp",
  "/assets/aistudio/copia_de_chave_presen_a_e926370f.webp",
  "/assets/aistudio/chave_codificada_61bbf99e.webp",
  "/assets/aistudio/copia_de_chave_canivete_c32c3b5f.webp",
  "/assets/aistudio/chaveiro_perto_de_mim_810bc103.webp",
  "/assets/aistudio/chaveiro__12__3470a65c.webp",
  "/assets/aistudio/copia_de_chaves_automotivas_9257cbcc.webp",
  "/assets/aistudio/chaveiro_urgente_bb7a0916.webp",
  "/assets/aistudio/chaveiro__13__366ecc04.webp",
  "/assets/aistudio/telefone_de_chaveiro_3353b581.webp",
  "/assets/aistudio/chaveiro__1__a42b7bff.webp",
  "/assets/aistudio/chaveiro_por_perto_a70100ed.webp",
  "/assets/aistudio/chaveiro__15__dda6cb28.webp",
  "/assets/aistudio/preciso_de_um_chaveiro_deb6c779.webp",
  "/assets/aistudio/chaveiro__14__81843189.webp"
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Eduardo H. Carvalho", location: "Moema - SP", text: "A chave quebrou dentro da fechadura de casa à noite e o Chaveiro Galvão resolveu tudo com muita calma e cuidado. Retirou o pedaço sem estragar a porta e já deixou uma cópia nova funcionando perfeitamente.", rating: 5, image: "", ownerReply: "Obrigado pela confiança, Eduardo! Em situações de emergência, nossa prioridade é resolver com agilidade e cuidado com a sua porta." },
  { id: 2, name: "Fernanda L. Nogueira", location: "Pinheiros - SP", text: "Acabei de me mudar e solicitei a troca de segredo das fechaduras do apartamento. Atendimento super educado, organizado e me entregaram todas as chaves novas lacradas. Recomendo muito!", rating: 5, image: "", ownerReply: "Parabéns pelo novo lar, Fernanda! Trocar o segredo na mudança traz tranquilidade para toda a família. Conte sempre com o Chaveiro Galvão." },
  { id: 3, name: "Henrique S. Teixeira", location: "Vila Mariana - SP", text: "Esqueci a chave pelo lado de dentro e a porta bateu. Chamei pelo WhatsApp e o profissional abriu sem deixar nenhum arranhão na pintura da porta. Serviço excelente e preço justo.", rating: 5, image: "", ownerReply: "Cuidar do acabamento da sua porta é fundamental para nós, Henrique. Agradecemos muito pela avaliação!" },
  { id: 4, name: "Patrícia C. Ramos", location: "Tatuapé - SP", text: "Precisei fazer várias cópias de chaves para a equipe do meu consultório. Todas ficaram perfeitas, girando macio na fechadura logo na primeira tentativa. Trabalho muito caprichado.", rating: 5, image: "", ownerReply: "Ficamos felizes que todas as cópias tenham ficado perfeitas, Patrícia! Sempre que precisar, estamos à disposição." },
  { id: 5, name: "Fábio M. Oliveira", location: "Santana - SP", text: "A fechadura do portão de casa estava emperrando há semanas até travar de vez. O técnico do Chaveiro Galvão desmontou, regulou e lubrificou tudo sem eu precisar gastar com peça nova. Muito honesto.", rating: 5, image: "", ownerReply: "Sempre buscamos a solução mais honesta e econômica para o cliente, Fábio. Muito obrigado pelo reconhecimento!" },
  { id: 6, name: "Camila R. Duarte", location: "Perdizes - SP", text: "Instalei uma fechadura auxiliar de segurança na porta social do meu apartamento. O acabamento na madeira ficou impecável e a chave gira com total suavidade.", rating: 5, image: "", ownerReply: "Segurança reforçada com acabamento limpo é o nosso padrão, Camila. Obrigado por escolher o Chaveiro Galvão!" },
  { id: 7, name: "André V. Barros", location: "Ipiranga - SP", text: "Fiquei trancado para fora de casa no domingo à tarde e fui muito bem atendido. Profissional pontual, atencioso e resolveu o problema sem complicação.", rating: 5, image: "", ownerReply: "Nosso plantão funciona também aos domingos e feriados para não deixar você na mão, André. Grande abraço!" },
  { id: 8, name: "Luciana P. Freitas", location: "Bela Vista - SP", text: "Perdi a chave da porta dos fundos e não tinha reserva. O chaveiro fez uma nova chave direto pelo segredo da fechadura, evitando que eu precisasse comprar tudo novo.", rating: 5, image: "", ownerReply: "Fazer a chave pelo segredo preserva a fechadura original e gera uma ótima economia, Luciana. Foi um prazer atendê-la!" },
  { id: 9, name: "Maurício G. Rocha", location: "Mooca - SP", text: "Troca completa da fechadura do portão da garagem. Atendimento transparente do orçamento até a finalização, profissional muito caprichoso e educado.", rating: 5, image: "", ownerReply: "Transparência e capricho em cada atendimento são valores do Chaveiro Galvão, Maurício. Obrigado pela confiança!" },
  { id: 10, name: "Beatriz A. Monteiro", location: "Consolação - SP", text: "Precisei de abertura residencial de urgência e o atendimento pelo WhatsApp foi super claro. O técnico resolveu com muita habilidade e cordialidade.", rating: 5, image: "", ownerReply: "Agradecemos demais pelo carinho e pela recomendação, Beatriz! Conte sempre conosco." }
];

export const AUTO_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Rafael C. Silveira", location: "Moema - SP", text: "A chave do meu Volkswagen travou na ignição no estacionamento e não virava de jeito nenhum. O técnico do Chaveiro Galvão fez o reparo no local e o contato voltou a funcionar macio.", rating: 5, image: "", ownerReply: "Recuperar o contato de ignição no próprio local evita guincho e dor de cabeça, Rafael. Obrigado pela confiança!" },
  { id: 2, name: "Mariana T. Lopes", location: "Tatuapé - SP", text: "Perdi a única chave do meu HB20 no shopping e não tinha reserva. O chaveiro foi até o estacionamento, confeccionou a nova chave codificada e o carro ligou de primeira.", rating: 5, image: "", ownerReply: "Atendimento móvel completo para você sair dirigindo sem precisar de guincho, Mariana. Agradecemos a avaliação!" },
  { id: 3, name: "Diego F. Martins", location: "Jardins - SP", text: "A chave do meu Honda Civic quebrou dentro da ignição na saída do trabalho. O profissional retirou o pedaço quebrado sem danificar nada e já entregou uma cópia nova testada.", rating: 5, image: "", ownerReply: "Preservar a ignição original do veículo é sempre nossa prioridade, Diego. Muito obrigado pela recomendação!" },
  { id: 4, name: "Letícia M. Cunha", location: "Vila Mariana - SP", text: "Meu Jeep Renegade parou de reconhecer a chave no painel e não dava partida. O Chaveiro Galvão realizou a programação no local e resolveu tudo sem precisar levar para a concessionária.", rating: 5, image: "", ownerReply: "Resolver no próprio local traz economia e praticidade, Letícia. Conte sempre com a nossa equipe!" },
  { id: 5, name: "Sérgio R. Campos", location: "Ipiranga - SP", text: "Meu utilitário de trabalho deu problema na partida durante as entregas. O atendimento foi muito ágil e pude voltar para a rota no mesmo dia sem perder os compromissos.", rating: 5, image: "", ownerReply: "Sabemos o quanto um veículo de trabalho parado faz falta, Sérgio. Ficamos felizes em ajudar!" },
  { id: 6, name: "Tatiana B. Azevedo", location: "Pinheiros - SP", text: "Fiz a cópia da chave automotiva com telecomando para o meu Onix. Testamos a partida, as travas e o alarme na hora, tudo funcionando perfeitamente.", rating: 5, image: "", ownerReply: "Testar cada função junto com o cliente garante total tranquilidade, Tatiana. Obrigado pelo retorno!" },
  { id: 7, name: "Gustavo N. Pereira", location: "Santana - SP", text: "A ignição da minha picape não liberava a chave ao desligar o carro. O técnico identificou o defeito e fez o ajuste completo no local com muita competência.", rating: 5, image: "", ownerReply: "Ficamos muito felizes em resolver o problema da ignição com segurança, Gustavo. Boa viagem!" },
  { id: 8, name: "Aline D. Souza", location: "Bela Vista - SP", text: "Excelente atendimento no domingo para resolver a chave do meu carro que desprogramou após a troca da bateria. Profissional super educado e atencioso.", rating: 5, image: "", ownerReply: "Estamos disponíveis todos os dias para qualquer imprevisto com chaves automotivas em São Paulo, Aline. Obrigado!" },
  { id: 9, name: "Paulo V. Mendes", location: "Mooca - SP", text: "Precisei reprogramar a chave de um Peugeot e o trabalho foi impecável. O carro reconheceu tudo de imediato e sem nenhum aviso no painel.", rating: 5, image: "", ownerReply: "Agradecemos muito pela confiança no Chaveiro Galvão, Paulo! Estamos sempre à disposição." },
  { id: 10, name: "Juliana K. Ferreira", location: "Centro - SP", text: "Fui muito bem atendida em uma emergência automotiva no Centro. Orçamento claro desde o início, sem surpresas e serviço com garantia.", rating: 5, image: "", ownerReply: "Transparência no orçamento e qualidade no serviço são nossos compromissos, Juliana. Grande abraço!" }
];

export const ABERTURA_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Thiago L. Correia", location: "Moema - SP", text: "Fechei a porta do meu Corolla com a chave na ignição e o carro travou. O Chaveiro Galvão fez a abertura técnica sem encostar na pintura nem danificar as borrachas. Serviço impecável!", rating: 5, image: "", ownerReply: "Abertura limpa e sem danos à lataria é nossa marca registrada, Thiago. Que alívio resolver tudo tranquilo!" },
  { id: 2, name: "Isabela G. Vieira", location: "Tatuapé - SP", text: "Esqueci a bolsa com a chave dentro do porta-malas do meu SUV no estacionamento do mercado. O técnico abriu com total cuidado e agilidade. Recomendo demais!", rating: 5, image: "", ownerReply: "Esse travamento automático do porta-malas acontece muito, Isabela. Ficamos felizes em ajudar!" },
  { id: 3, name: "Renato P. Aguiar", location: "Pinheiros - SP", text: "Tranquei a chave dentro da minha Hilux. O profissional do Chaveiro Galvão fez a abertura com muito cuidado, sem forçar a porta nem deixar marcas. Trabalho de alto nível.", rating: 5, image: "", ownerReply: "Preservar 100% a estrutura e a vedação do veículo é regra por aqui, Renato. Muito obrigado pela avaliação!" },
  { id: 4, name: "Vanessa S. Borges", location: "Vila Mariana - SP", text: "O carro travou com a chave e o celular lá dentro. Pedi ajuda em uma loja perto para chamar o Chaveiro Galvão e fui socorrida com muita atenção e rapidez.", rating: 5, image: "", ownerReply: "Nessas horas de aperto, atendimento ágil faz toda a diferença, Vanessa. Que bom que deu tudo certo!" },
  { id: 5, name: "Marcelo H. Lima", location: "Santana - SP", text: "Fiquei trancado para fora do meu Honda Civic à noite em um posto. Profissional pontual, educado e cobrou exatamente o valor combinado no orçamento.", rating: 5, image: "", ownerReply: "Respeito ao orçamento combinado em qualquer horário é nosso compromisso, Marcelo. Obrigado pela preferência!" },
  { id: 6, name: "Carolina E. Castro", location: "Jardins - SP", text: "Precisei abrir uma BMW que travou com a chave dentro. Fiquei receosa pelo sistema de segurança do carro, mas o técnico mostrou total domínio e abriu sem nenhum dano.", rating: 5, image: "", ownerReply: "Atendemos veículos nacionais e importados com o máximo cuidado, Carolina. Muito obrigado pelo retorno!" },
  { id: 7, name: "Leandro A. Ribeiro", location: "Ipiranga - SP", text: "Tranquei a chave na caçamba da minha Fiat Toro. O atendimento foi excelente e a abertura foi feita sem nenhum risco na lataria ou na maçaneta.", rating: 5, image: "", ownerReply: "Cuidado total com cada detalhe do veículo, Leandro. Conte sempre com o Chaveiro Galvão!" },
  { id: 8, name: "Daniela M. Costa", location: "Bela Vista - SP", text: "Meu cachorro apertou a trava da porta e trancou o carro com a chave dentro. A equipe do Chaveiro Galvão deu total prioridade e resolveu tudo com muita calma e carinho.", rating: 5, image: "", ownerReply: "Situações com pets ou crianças têm prioridade máxima no nosso atendimento, Daniela. Que bom que ficou tudo bem!" },
  { id: 9, name: "Ricardo B. Santana", location: "Consolação - SP", text: "Tranquei a chave do meu furgão durante uma entrega no Centro. O chaveiro resolveu super bem e não perdi o restante do meu expediente. Nota dez!", rating: 5, image: "", ownerReply: "Ficamos felizes em ajudar você a seguir com suas entregas sem prejuízo, Ricardo. Bom trabalho!" },
  { id: 10, name: "Priscila F. Machado", location: "Mooca - SP", text: "Atendimento muito educado e profissional. Explicou como seria feita a abertura sem riscos e cumpriu tudo perfeitamente. Super indico em São Paulo!", rating: 5, image: "", ownerReply: "Agradecemos muito pela confiança e pela indicação, Priscila! Conte sempre com o Chaveiro Galvão." }
];

export const CHAVES_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Rodrigo A. Farias", location: "Mooca - SP", text: "Perdi a chave codificada do meu Cruze e não tinha reserva. O Chaveiro Galvão veio até o condomínio, confeccionou a nova chave e programou tudo na hora. Ficou perfeito!", rating: 5, image: "", ownerReply: "Resolver a perda total no próprio local sem precisar de guincho é nossa especialidade, Rodrigo. Obrigado!" },
  { id: 2, name: "Simone T. Cardoso", location: "Tatuapé - SP", text: "Fiz uma cópia codificada para o meu Sandero. O profissional testou a partida e o telecomando na minha frente antes de encerrar. Muita transparência e qualidade.", rating: 5, image: "", ownerReply: "Testar tudo na frente do cliente garante 100% de segurança, Simone. Agradecemos sua avaliação!" },
  { id: 3, name: "Felipe N. Araújo", location: "Centro - SP", text: "Depois de uma pane elétrica, o carro parou de reconhecer a chave codificada. O técnico veio até o local, refez a programação e o motor pegou normalmente.", rating: 5, image: "", ownerReply: "Quedas de bateria podem desconfigurar a chave, Felipe. Que bom que resolvemos rapidinho para você!" },
  { id: 4, name: "Gabriela R. Pires", location: "Pinheiros - SP", text: "Fiz a chave reserva codificada do meu Toyota Yaris no estacionamento do trabalho. Acabamento idêntico ao original e preço muito mais acessível que na concessionária.", rating: 5, image: "", ownerReply: "Qualidade original com valor justo e comodidade no seu endereço, Gabriela. Boa rodagem!" },
  { id: 5, name: "Vinícius D. Moreira", location: "Vila Mariana - SP", text: "A lâmina da chave da minha Ford Ranger estava bem gasta e enroscando na ignição. Fizeram uma chave nova com corte preciso e ficou girando super leve.", rating: 5, image: "", ownerReply: "Uma lâmina nova evita o desgaste precoce do miolo de ignição, Vinícius. Obrigado pela confiança!" },
  { id: 6, name: "Larissa C. Batista", location: "Santana - SP", text: "Atendimento nota dez para codificação da chave do meu Peugeot 208. Tudo configurado direto no carro, com alarme e travas funcionando perfeitamente.", rating: 5, image: "", ownerReply: "Ficamos felizes com o seu retorno, Larissa! Conte sempre com o Chaveiro Galvão." },
  { id: 7, name: "Alexandre M. Braga", location: "Jardins - SP", text: "Excelente serviço na chave codificada da minha Amarok. Encaixe perfeito na ignição e partida imediata sem nenhum erro no painel.", rating: 5, image: "", ownerReply: "Foi um prazer atendê-lo, Alexandre! Qualidade e precisão em cada chave entregue." },
  { id: 8, name: "Natália V. Peixoto", location: "Ipiranga - SP", text: "Fiz a cópia codificada com controle para o meu HB20. O alcance dos botões ficou ótimo e o atendimento foi super atencioso. Recomendo o Chaveiro Galvão!", rating: 5, image: "", ownerReply: "Trabalhamos apenas com chaves de padrão original e garantia, Natália. Muito obrigado!" },
  { id: 9, name: "Bruno E. Fonseca", location: "Perdizes - SP", text: "Perdi a chave do carro no fim de semana e o Chaveiro Galvão me salvou. Fizeram a nova chave codificada do zero no local e desativaram a perdida.", rating: 5, image: "", ownerReply: "Desativar a chave perdida garante a segurança total do seu veículo, Bruno. Grande abraço!" },
  { id: 10, name: "Helena S. Rezende", location: "Bela Vista - SP", text: "Profissional super educado e caprichoso. A chave codificada do meu Fiat Pulse ficou igual à original de fábrica.", rating: 5, image: "", ownerReply: "Entregar acabamento e funcionamento de fábrica é o nosso objetivo, Helena. Obrigado!" }
];

export const MOTO_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Lucas G. Alencar", location: "Mooca - SP", text: "Perdi o controle de presença da minha Honda PCX e não tinha o código reserva. O Chaveiro Galvão resolveu tudo na minha garagem, programando uma nova chave presencial original sem precisar trocar peças caras.", rating: 5, image: "", ownerReply: "Resolver direto no local economiza muito em relação à concessionária, Lucas! Aproveite sua scooter!" },
  { id: 2, name: "Matheus R. Cavalcante", location: "Tatuapé - SP", text: "A chave da minha BMW GS entortou no tanque. O profissional retirou com cuidado sem riscar nada e já fez uma chave codificada nova pronta para rodar.", rating: 5, image: "", ownerReply: "Cuidado máximo com o acabamento da sua moto, Matheus. Boas viagens com a BMW!" },
  { id: 3, name: "Caio B. Nogueira", location: "Vila Mariana - SP", text: "A chave presencial da minha Yamaha NMAX parou de ser reconhecida. O técnico avaliou e sincronizou tudo no local, voltou a funcionar perfeitamente.", rating: 5, image: "", ownerReply: "Ficamos felizes em colocar sua NMAX para rodar novamente, Caio. Grande abraço!" },
  { id: 4, name: "Igor P. Vasconcelos", location: "Santana - SP", text: "Fiz a cópia codificada da minha Honda CB 650R com o Chaveiro Galvão. Serviço limpo, mantendo toda a originalidade da moto e testado na hora.", rating: 5, image: "", ownerReply: "Manter a moto 100% original e segura é nossa prioridade, Igor. Muito obrigado!" },
  { id: 5, name: "Gabriel S. Tavares", location: "Pinheiros - SP", text: "Quebrei a chave na trava do baú da moto com meus pertences lá dentro. O chaveiro retirou o pedaço quebrado e já confeccionou outra chave na hora.", rating: 5, image: "", ownerReply: "Baú travado no meio do dia é um sufoco, Gabriel! Que bom que conseguimos resolver tudo tranquilamente." },
  { id: 6, name: "Leonardo M. Queiroz", location: "Ipiranga - SP", text: "Perdi a chave da minha Yamaha Lander e o técnico fez uma nova direto pelo segredo da ignição, sem desmontar a moto inteira. Excelente!", rating: 5, image: "", ownerReply: "Preservar a montagem original da moto faz toda a diferença, Leonardo. Valeu pelo retorno!" },
  { id: 7, name: "André F. Siqueira", location: "Jardins - SP", text: "Fiz a cópia da chave de presença da minha XMAX 250. Testamos partida, abertura do banco e tanque, tudo 100% aprovado.", rating: 5, image: "", ownerReply: "Testar cada função antes de finalizar é nosso padrão de qualidade, André. Obrigado!" },
  { id: 8, name: "Thiago R. Pacheco", location: "Bela Vista - SP", text: "Ótimo atendimento para codificação de chave da minha Kawasaki. Muito cuidado com a moto e ótimo preço.", rating: 5, image: "", ownerReply: "Cuidamos de cada moto como se fosse nossa, Thiago. Obrigado pela confiança!" },
  { id: 9, name: "Bruno H. Neves", location: "Belém - SP", text: "O miolo da ignição da minha Honda Titan estava travando por causa de sujeira. O técnico fez a revisão e lubrificação e ficou macio como novo.", rating: 5, image: "", ownerReply: "A manutenção do miolo evita ficar na mão no dia a dia, Bruno. Conte sempre conosco!" },
  { id: 10, name: "Felipe C. Moraes", location: "Consolação - SP", text: "A chave da moto entortou durante meu expediente de entregas e o Chaveiro Galvão me atendeu no local com muita agilidade. Super recomendo!", rating: 5, image: "", ownerReply: "Agradecemos a confiança, Felipe! Desejamos ótimas e seguras entregas sempre." }
];

export const CANIVETE_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Marcelo D. Guimarães", location: "Mooca - SP", text: "A mola da chave canivete do meu Fox quebrou e a lâmina ficava abrindo sozinha no bolso. O Chaveiro Galvão trocou a carcaça e deixou o acionamento firme como novo!", rating: 5, image: "", ownerReply: "Uma carcaça nova e firme devolve toda a praticidade da chave canivete, Marcelo. Obrigado pela avaliação!" },
  { id: 2, name: "Cláudia R. Bezerra", location: "Tatuapé - SP", text: "Transformei a chave comum do meu Gol em uma chave canivete com telecomando no Chaveiro Galvão. Ficou super moderna e prática no dia a dia.", rating: 5, image: "", ownerReply: "A chave canivete traz muito mais conforto e estilo, Cláudia. Que bom que você gostou!" },
  { id: 3, name: "Roberto F. Lacerda", location: "Bela Vista - SP", text: "Os botões da chave canivete do meu Onix estavam rasgados. Trocaram apenas a carcaça aproveitando minha placa e chip originais, economizei bastante.", rating: 5, image: "", ownerReply: "Aproveitar a eletrônica original quando está boa é a opção mais inteligente e econômica, Roberto. Valeu!" },
  { id: 4, name: "Juliana V. Amaral", location: "Vila Mariana - SP", text: "A lâmina da chave canivete do meu Civic entortou. Fizeram o corte de uma lâmina nova com encaixe perfeito na ignição e nas portas.", rating: 5, image: "", ownerReply: "Corte preciso garante funcionamento suave na ignição, Juliana. Muito obrigado pela recomendação!" },
  { id: 5, name: "Guilherme P. Prado", location: "Pinheiros - SP", text: "Fiz uma chave canivete reserva completa para o meu Renegade. Material resistente, ótimo acabamento e garantia.", rating: 5, image: "", ownerReply: "Trabalhamos apenas com carcaças reforçadas de padrão original, Guilherme. Grande abraço!" },
  { id: 6, name: "Renata S. Barreto", location: "Santana - SP", text: "Minha chave canivete caiu no chão e parou de acionar o alarme. O técnico consertou o botão interno sem eu precisar comprar uma chave nova. Muito honesto!", rating: 5, image: "", ownerReply: "Sempre que o reparo é possível, priorizamos o conserto para gerar economia, Renata. Obrigado!" },
  { id: 7, name: "Henrique L. Bastos", location: "Jardins - SP", text: "Chave canivete da minha Amarok feita no local com programação do alarme e teste completo na hora. Serviço impecável do Chaveiro Galvão.", rating: 5, image: "", ownerReply: "Agilidade e qualidade de fábrica em cada entrega, Henrique. Agradecemos o retorno!" },
  { id: 8, name: "Débora C. Lemos", location: "Ipiranga - SP", text: "Troquei a carcaça gasta da chave canivete do meu Peugeot 208 por um modelo reforçado. Ficou excelente e muito mais resistente.", rating: 5, image: "", ownerReply: "Agora a chave vai durar por muito mais tempo, Débora. Obrigado pela confiança!" },
  { id: 9, name: "Júlio M. Mattos", location: "Consolação - SP", text: "Ótimo custo-benefício para fazer a chave canivete do meu Renault Duster. O controle responde super bem à distância.", rating: 5, image: "", ownerReply: "Qualidade com preço justo é o nosso compromisso, Júlio. Conte sempre com o Chaveiro Galvão!" },
  { id: 10, name: "Aline G. Portela", location: "Belém - SP", text: "Atendimento muito transparente. Achei que precisaria de uma chave completa, mas resolveram trocando apenas a lâmina e o botão. Nota mil!", rating: 5, image: "", ownerReply: "Honestidade e transparência em primeiro lugar, Aline. Um grande abraço de toda a equipe!" }
];

export const PRESENCIAL_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Fernando S. Queiroz", location: "Mooca - SP", text: "Perdi a chave presencial do meu Corolla Cross na garagem. O Chaveiro Galvão veio até o local, programou uma nova chave original e desabilitou a antiga por segurança.", rating: 5, image: "", ownerReply: "Descadastrar a chave perdida garante tranquilidade total para você e sua família, Fernando. Obrigado!" },
  { id: 2, name: "Tatiane R. Montalvão", location: "Jardins - SP", text: "O botão Start/Stop do meu Jeep Compass não detectava a chave de presença. O técnico veio até os Jardins e fez a sincronização completa na hora.", rating: 5, image: "", ownerReply: "Que bom que resolvemos tudo no próprio local sem transtornos, Tatiane. Conte sempre conosco!" },
  { id: 3, name: "Lucas E. Fontes", location: "Vila Mariana - SP", text: "Fiz uma cópia da chave presencial da minha BMW 320i sem precisar desmontar nada do painel. Serviço muito profissional e seguro.", rating: 5, image: "", ownerReply: "Preservar a originalidade do seu veículo é nossa prioridade absoluta, Lucas. Aproveite sua BMW!" },
  { id: 4, name: "Bianca V. Mendonça", location: "Pinheiros - SP", text: "A chave presencial da minha Tracker molhou e parou de funcionar. A equipe do Chaveiro Galvão recuperou a placa e reprogramou a presença no mesmo dia.", rating: 5, image: "", ownerReply: "Agir rápido após contato com água ajuda muito na recuperação da chave, Bianca. Obrigado pelo retorno!" },
  { id: 5, name: "Márcio D. Pinheiro", location: "Tatuapé - SP", text: "Programação de chave presencial para Nissan Kicks feita no local. Abertura por aproximação e partida no botão funcionando perfeitamente.", rating: 5, image: "", ownerReply: "Entregar todas as funções de fábrica 100% ativas é o nosso padrão, Márcio. Abraço!" },
  { id: 6, name: "Priscila A. Brito", location: "Santana - SP", text: "Fiz uma segunda chave presencial para o meu Jeep Renegade. Profissional atencioso, entregou tudo testado incluindo o corte da lâmina de emergência.", rating: 5, image: "", ownerReply: "A lâmina de emergência é essencial caso a bateria descarregue, Priscila. Muito obrigado pela avaliação!" },
  { id: 7, name: "Ricardo V. Valente", location: "Ipiranga - SP", text: "Cópia de chave presencial para Ford Ranger feita com muita competência pelo Chaveiro Galvão. Tudo testado na minha frente.", rating: 5, image: "", ownerReply: "Ficamos muito felizes com a sua satisfação, Ricardo! Estamos sempre prontos para atender." },
  { id: 8, name: "Lilian P. Naves", location: "Bela Vista - SP", text: "Excelente alternativa à concessionária para fazer a chave presencial do meu Audi Q3. Atendimento no mesmo dia na porta de casa e preço justo.", rating: 5, image: "", ownerReply: "Praticidade, qualidade original e economia real, Lilian. Agradecemos muito a recomendação!" },
  { id: 9, name: "Diego B. Ribeiro", location: "Consolação - SP", text: "Atendimento no sábado à tarde para chave presencial do meu Honda HR-V. O técnico testou o travamento e o Start/Stop na hora. Excelente!", rating: 5, image: "", ownerReply: "Nosso atendimento móvel funciona também aos finais de semana, Diego. Tamo junto!" },
  { id: 10, name: "Roberta C. Vasconcelos", location: "Belém - SP", text: "Chave de presença para Volkswagen T-Cross idêntica à original, ótimo acabamento e resposta imediata. Recomendo o Chaveiro Galvão!", rating: 5, image: "", ownerReply: "Qualidade de primeira linha para a sua melhor experiência, Roberta. Um grande abraço!" }
];

export const FECHADURAS_TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Marcos A. Penteado", location: "Mooca - SP", text: "Contratei o Chaveiro Galvão para instalar uma fechadura digital biométrica na porta de madeira de casa. Acabamento impecável, sem lascar a porta, e ainda ajudou a cadastrar todas as digitais.", rating: 5, image: "", ownerReply: "Instalação limpa e bem alinhada faz toda a diferença na fechadura digital, Marcos. Aproveitem a praticidade!" },
  { id: 2, name: "Helena G. Guimarães", location: "Tatuapé - SP", text: "Aluguei um apartamento e troquei os segredos das fechaduras da porta social no mesmo dia. Profissional pontual e me entregou as chaves novas lacradas.", rating: 5, image: "", ownerReply: "Trocar o segredo ao entrar em um novo imóvel é essencial, Helena. Obrigado por escolher o Chaveiro Galvão!" },
  { id: 3, name: "Renato F. Farias", location: "Belém - SP", text: "A fechadura do portão social travou e não abria mais. O técnico do Chaveiro Galvão fez a substituição por um modelo reforçado com cilindro novo e deixou tudo ajustado.", rating: 5, image: "", ownerReply: "Portões com grande circulação pedem fechaduras resistentes e bem reguladas, Renato. Obrigado!" },
  { id: 4, name: "Daniela F. Frota", location: "Vila Mariana - SP", text: "Instalação de fechadura digital de embutir com aplicativo. O técnico configurou tudo com paciência e explicou direitinho como usar no dia a dia.", rating: 5, image: "", ownerReply: "Foi um prazer ajudar na instalação e configuração, Daniela! Conte sempre conosco." },
  { id: 5, name: "Eduardo B. Bittencourt", location: "Pinheiros - SP", text: "Troquei o cilindro comum do escritório por um modelo multiponto de alta segurança. Trabalho limpo, organizado e muito profissional.", rating: 5, image: "", ownerReply: "Cilindros multiponto elevam muito a proteção do imóvel, Eduardo. Grande abraço!" },
  { id: 6, name: "Carla S. Mendes", location: "Jardins - SP", text: "A maçaneta quebrou por dentro e a porta ficou travada. O técnico do Chaveiro Galvão abriu sem danificar a madeira e já trocou o mecanismo interno no mesmo atendimento.", rating: 5, image: "", ownerReply: "Levar peças de reposição no atendimento permite resolver tudo na hora, Carla. Obrigado pelo feedback!" },
  { id: 7, name: "Luiz F. Salgado", location: "Santana - SP", text: "Perdi minhas chaves na rua e pedi a troca de segredo de três fechaduras tetra em casa. Preço justo, serviço limpo e com garantia.", rating: 5, image: "", ownerReply: "Alterar o segredo é bem mais econômico do que trocar todas as fechaduras, Luiz. Conte sempre conosco!" },
  { id: 8, name: "Patrícia R. Rezende", location: "Ipiranga - SP", text: "Instalaram uma trava auxiliar tetra na minha porta pivotante. Alinhamento perfeito, sem raspar no batente e chave girando bem macia.", rating: 5, image: "", ownerReply: "Portas pivotantes exigem ajuste fino para funcionar com suavidade, Patrícia. Agradecemos a preferência!" },
  { id: 9, name: "Sérgio M. Munhoz", location: "Bela Vista - SP", text: "A fechadura antiga da porta principal estava emperrando faz tempo. O profissional desmontou, revisou e lubrificou o mecanismo e ficou como nova.", rating: 5, image: "", ownerReply: "A revisão preventiva evita que a fechadura trave de vez, Sérgio. Um grande abraço!" },
  { id: 10, name: "Aline V. Vasconcelos", location: "Consolação - SP", text: "Profissional pontual, educado e muito bem equipado para trocar a fechadura do meu apartamento. Serviço excelente e com garantia.", rating: 5, image: "", ownerReply: "Pontualidade, cuidado e garantia são compromissos do Chaveiro Galvão, Aline. Muito obrigado!" }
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
    question: "Qual a vantagem de chamar o Chaveiro Galvão em vez da concessionária?",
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
    question: "A chave codificada feita pelo Chaveiro Galvão é original?",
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

export const TATUAPE_FAQ_ITEMS: FaqItem[] = [
  {
    question: "Vocês têm chaveiro no Tatuapé 24 horas aberto agora?",
    answer: "Sim! O Chaveiro Galvão atua como chaveiro tatuapé são paulo em regime de plantão 24 horas, inclusive de madrugada, domingos e feriados. Se você procura por chaveiro tatuape abertos agora ou chaveiro aberto tatuapé são paulo, nossa equipe móvel já está pronta para sair até o seu endereço."
  },
  {
    question: "Vocês atendem chaveiro tatuape perto de mim dentro de 400 m ou 800 m?",
    answer: "Sim. Com unidades móveis posicionadas na região, atendemos quem pesquisa por chaveiro tatuape perto de mim, chaveiro perto de mim tatuape, chaveiro tatuape dentro de 400 m e chaveiro tatuape dentro de 800 m em todo o bairro — incluindo Praça Silvio Romero, Metrô Tatuapé, Metrô Carrão e Anália Franco."
  },
  {
    question: "Fazem atendimento de chaveiro no Shopping Tatuapé?",
    answer: "Sim! Se você trancou a chave no veículo ou perdeu a chave no estacionamento, atuamos como chaveiro shopping tatuapé (Shopping Metrô Tatuapé e Shopping Metrô Boulevard Tatuapé), realizando abertura sem danos e confecção de nova chave no próprio estacionamento."
  },
  {
    question: "Vocês são chaveiro automotivo no Tatuapé para carros nacionais e importados?",
    answer: "Sim. Somos especialista em chaveiro automotivo tatuape e chaveiro automotivo tatuapé são paulo. Realizamos abertura técnica sem riscos na lataria, cópia de chave codificada, chave canivete e chave presencial (Smart Key) para quem precisa de chaveiro carro tatuape ou chaveiro de carro tatuape."
  },
  {
    question: "Qual a área coberta pelo chaveiro na região do Tatuapé?",
    answer: "Como chaveiro 24 horas tatuapé são paulo e chaveiro 24h no tatuape, atendemos residências, condomínios, comércios e veículos em todo o bairro e arredores: Vila Gomes Cardim, Jardim Anália Franco, Parque São Jorge, Vila Carrão e Belém."
  },
  {
    question: "Como solicitar orçamento com o chaveiro 24 horas Tatuapé SP?",
    answer: "Basta chamar pelo WhatsApp ou ligar agora. Informamos o orçamento transparente na hora e aceitamos Pix, cartão de crédito, débito e dinheiro diretamente com o técnico no local."
  }
];
