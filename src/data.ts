import { Student, Ride, Message, Notification, Review } from './types';

export const CURRENT_USER: Student = {
  id: 'felipe_durant',
  name: 'Felipe Durant',
  avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop&crop=face',
  rating: 4.8,
  reviewsCount: 14,
  course: 'Engenharia de Computação',
  semester: 6,
  isVerified: true,
  verifiedEmail: 'felipedurant35@gmail.com',
  role: 'both',
  pixKey: 'felipedurant35@gmail.com',
  vehicle: {
    model: 'Chevrolet Onix',
    plate: 'PQP-2026',
    color: 'Prata Metálico'
  }
};

export const MOCK_STUDENTS: Student[] = [
  {
    id: 'mariana_santos',
    name: 'Mariana Santos',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    rating: 4.9,
    reviewsCount: 22,
    course: 'Ciência de Computação',
    semester: 4,
    isVerified: true,
    verifiedEmail: 'mariana.santos@reitoria.ufrj.br',
    role: 'both',
    pixKey: 'mariana-pix@banco.com',
    vehicle: {
      model: 'Hyundai HB20',
      plate: 'UNI-4321',
      color: 'Branco polar'
    }
  },
  {
    id: 'lucas_oliveira',
    name: 'Lucas Oliveira',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    rating: 4.7,
    reviewsCount: 9,
    course: 'Arquitetura e Urbanismo',
    semester: 8,
    isVerified: true,
    verifiedEmail: 'lucas.arch@unigrand.edu.br',
    role: 'both',
    pixKey: 'lucas.pix@banco.com',
    vehicle: {
      model: 'Fiat Argo',
      plate: 'ARK-9811',
      color: 'Cinza chumbo'
    }
  },
  {
    id: 'beatriz_costa',
    name: 'Beatriz Costa',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face',
    rating: 4.6,
    reviewsCount: 18,
    course: 'Medicina',
    semester: 10,
    isVerified: true,
    verifiedEmail: 'beatriz.med@universidade.edu',
    role: 'passenger'
  },
  {
    id: 'thiago_mendes',
    name: 'Thiago Mendes',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
    rating: 4.5,
    reviewsCount: 11,
    course: 'Administração',
    semester: 3,
    isVerified: true,
    verifiedEmail: 'thiago.adm@universidade.edu',
    role: 'passenger'
  }
];

export const MOCK_RIDES: Ride[] = [
  {
    id: 'ride_felipe_1',
    driverId: CURRENT_USER.id,
    driverName: CURRENT_USER.name,
    driverAvatar: CURRENT_USER.avatar,
    driverRating: CURRENT_USER.rating,
    originName: 'Alojamento / Moradia Universitária',
    destinationName: 'Campus Maracanã (Engenharia)',
    time: '07:30',
    days: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex'],
    availableSeats: 2,
    totalSeats: 4,
    pricePerPassenger: 8.50,
    status: 'scheduled',
    recurrent: true,
    description: 'Carona diária matutina para as aulas do bloco H. Saída pontual às 07:30 da portaria da Moradia Estudantil.',
    passengers: [
      {
        studentId: 'beatriz_costa',
        name: 'Beatriz Costa',
        avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face',
        course: 'Medicina',
        status: 'approved'
      },
      {
        studentId: 'thiago_mendes',
        name: 'Thiago Mendes',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
        course: 'Administração',
        status: 'pending'
      }
    ],
    routePath: [
      { x: 15, y: 18 },
      { x: 22, y: 22 },
      { x: 28, y: 29 },
      { x: 34, y: 38 },
      { x: 42, y: 35 }
    ],
    currentPathIndex: 0
  },
  {
    id: 'ride_mariana_1',
    driverId: 'mariana_santos',
    driverName: 'Mariana Santos',
    driverAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    driverRating: 4.9,
    originName: 'Campus Saúde (Medicina e Biologia)',
    destinationName: 'Estação Metrô Universitária',
    time: '18:15',
    days: ['Seg', 'Qua', 'Sex'],
    availableSeats: 2,
    totalSeats: 4,
    pricePerPassenger: 6.00,
    status: 'scheduled',
    recurrent: true,
    description: 'Volta do campus saúde direto para o metrô no fim da tarde. Costumo esperar 5 minutos no estacionamento dos fundos.',
    passengers: [
      {
        studentId: CURRENT_USER.id,
        name: CURRENT_USER.name,
        avatar: CURRENT_USER.avatar,
        course: CURRENT_USER.course,
        status: 'approved'
      },
      {
        studentId: 'lucas_oliveira',
        name: 'Lucas Oliveira',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
        course: 'Arquitetura e Urbanismo',
        status: 'approved'
      }
    ],
    routePath: [
      { x: 80, y: 22 },
      { x: 72, y: 34 },
      { x: 63, y: 46 },
      { x: 55, y: 58 },
      { x: 48, y: 68 }
    ],
    currentPathIndex: 0
  },
  {
    id: 'ride_lucas_1',
    driverId: 'lucas_oliveira',
    driverName: 'Lucas Oliveira',
    driverAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    driverRating: 4.7,
    originName: 'Campus Centro (Reitoria)',
    destinationName: 'Polo Tecnológico',
    time: '13:10',
    days: ['Ter', 'Qui'],
    availableSeats: 3,
    totalSeats: 4,
    pricePerPassenger: 9.00,
    status: 'scheduled',
    recurrent: true,
    description: 'Ida para o polo tecnológico com flexibilidade. Divido o estacionamento integrado.',
    passengers: [],
    routePath: [
      { x: 18, y: 72 },
      { x: 32, y: 75 },
      { x: 47, y: 81 },
      { x: 62, y: 83 },
      { x: 74, y: 82 }
    ],
    currentPathIndex: 0
  }
];

export const INITIAL_MESSAGES: Message[] = [
  // Ride Felipe 1
  {
    id: 'msg_1',
    rideId: 'ride_felipe_1',
    senderId: 'beatriz_costa',
    senderName: 'Beatriz Costa',
    senderAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face',
    text: 'Oi Felipe! Amanhã de manhã tá confirmado né? Vou subir perto do bloco A do alojamento.',
    timestamp: 'Ontem, 20:30'
  },
  {
    id: 'msg_2',
    rideId: 'ride_felipe_1',
    senderId: CURRENT_USER.id,
    senderName: CURRENT_USER.name,
    senderAvatar: CURRENT_USER.avatar,
    text: 'Certinho Beatriz, tá super confirmado! Estarei lá às 07:30 em ponto. Pode me esperar na guarita principal, é mais fácil pra parar o carro.',
    timestamp: 'Ontem, 20:35'
  },
  {
    id: 'msg_3',
    rideId: 'ride_felipe_1',
    senderId: 'beatriz_costa',
    senderName: 'Beatriz Costa',
    senderAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face',
    text: 'Combinado! Já fiz o Pix das caronas dessa semana.',
    timestamp: 'Ontem, 20:41'
  },

  // Ride Mariana 1
  {
    id: 'msg_4',
    rideId: 'ride_mariana_1',
    senderId: 'mariana_santos',
    senderName: 'Mariana Santos',
    senderAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    text: 'Passando pra avisar que nossa aula de Bioestatística vai atrasar 15 minutos hoje, então vou sair do Campus Saúde às 18:15 ao invés de 18:00.',
    timestamp: 'Hoje, 14:02'
  },
  {
    id: 'msg_5',
    rideId: 'ride_mariana_1',
    senderId: 'lucas_oliveira',
    senderName: 'Lucas Oliveira',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    text: 'Tranquilo Mariana! Pra mim é até melhor que dá tempo de imprimir um projeto na papelaria do Centro de Tecnologia antes de descer.',
    timestamp: 'Hoje, 14:15'
  },
  {
    id: 'msg_6',
    rideId: 'ride_mariana_1',
    senderId: CURRENT_USER.id,
    senderName: CURRENT_USER.name,
    senderAvatar: CURRENT_USER.avatar,
    text: 'Sem problemas, Mariana! Avisando que estarei esperando na guarita secundária do Campus Saúde. Valeu pelo aviso!',
    timestamp: 'Hoje, 15:30'
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif_1',
    type: 'schedule_change',
    title: 'Horário Alterado!',
    text: 'Mariana Santos alterou a saída de Campus Saúde para 18:15 devido a atraso acadêmico.',
    timestamp: 'Há 2 horas',
    unread: true,
    rideId: 'ride_mariana_1'
  },
  {
    id: 'notif_2',
    type: 'seat_request',
    title: 'Solicitação de Carona',
    text: 'Thiago Mendes solicitou vaga para a carona matutina Recorrente (Alojamento -> Maracanã).',
    timestamp: 'Há 4 horas',
    unread: true,
    rideId: 'ride_felipe_1'
  },
  {
    id: 'notif_3',
    type: 'expense_paid',
    title: 'Pagamento Confirmado',
    text: 'Beatriz Costa realizou o rateio de custos de R$ 34,00 referente a 4 caronas completadas.',
    timestamp: 'Ontem',
    unread: false
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev_1',
    rideId: 'ride_felipe_completed',
    reviewerId: 'beatriz_costa',
    reviewerName: 'Beatriz Costa',
    reviewerAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop&crop=face',
    ratedUserId: CURRENT_USER.id,
    rating: 5,
    comment: 'Felipe é super pontual e o carro é muito limpo! Vamos conversando sobre engenharia o caminho todo, uma excelente carona.',
    tags: ['Super Pontual', 'Carro Limpo', 'Conversa Agradável', 'Direção Segura'],
    date: '08 Jun 2026'
  },
  {
    id: 'rev_2',
    rideId: 'ride_mariana_completed',
    reviewerId: CURRENT_USER.id,
    reviewerName: CURRENT_USER.name,
    reviewerAvatar: CURRENT_USER.avatar,
    ratedUserId: 'mariana_santos',
    rating: 5,
    comment: 'Mariana dirige muito bem, super prudente. Sempre escolhe boas playlists de MPB pra animar a volta depois de um dia puxado de aula.',
    tags: ['Direção Segura', 'Boa Música', 'Super Pontual'],
    date: '05 Jun 2026'
  },
  {
    id: 'rev_3',
    rideId: 'ride_lucas_completed',
    reviewerId: 'mariana_santos',
    reviewerName: 'Mariana Santos',
    reviewerAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    ratedUserId: 'lucas_oliveira',
    rating: 4,
    comment: 'Adorei a carona! Apenas houve um pequeno atraso devido ao trânsito na rampa de acesso do Centro Tecnológico, mas ele comunicou no chat.',
    tags: ['Comunicativo', 'Gentil'],
    date: '28 Mai 2026'
  }
];
