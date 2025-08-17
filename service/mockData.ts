import { Product } from '@/models/ProductInterface';
import { Banner } from '@/models/BannerInterface';

export const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Drone HEIFU Pro',
    images: [
      {
        isMain: true,
        url: '/assets/images/products/nike-black.png',
      },
    ],
    price: 29999.99,
    discount: 27999.99,
    description: 'Drone profissional com tecnologia de ponta para missões autônomas.',
  },
  {
    id: 2,
    title: 'Drone VTOne',
    images: [
      {
        isMain: true,
        url: '/assets/images/products/furniture-1.jpg',
      },
    ],
    price: 19999.99,
    discount: 18499.99,
    description: 'Drone VTOL de longo alcance para missões especiais.',
  },
  {
    id: 3,
    title: 'Drone BVQ418',
    images: [
      {
        isMain: true,
        url: '/assets/images/products/banner-21.jpg',
      },
    ],
    price: 15999.99,
    discount: 14999.99,
    description: 'Quadricóptero Classe 3 para missões táticas.',
  },
];

export const mockBanners: Banner[] = [
  {
    id: 1,
    title: 'Tecnologia de Ponta em Drones',
    description: 'Descubra o poder dos nossos VANTs com tecnologia de IA para voo autônomo',
    imageUrl: '/assets/images/banners/nex/agras.png',
    button: {
      text: 'Saiba mais',
      url: 'https://wa.me/5516999693292'
    }
  },
  {
    id: 2,
    title: 'Soluções Profissionais',
    description: 'Drones especializados para agricultura, defesa e infraestrutura',
    imageUrl: '/assets/images/banners/nike_02.jpeg',
    button: {
      text: 'Saiba mais',
      url: 'https://wa.me/5516999693292'
    }
  },
  {
    id: 3,
    title: 'Inovação em Cada Voo',
    description: 'Sistema de navegação avançado com GPS de alta precisão',
    imageUrl: '/assets/images/banners/nike_03.jpeg',
    button: {
      text: 'Saiba mais',
      url: 'https://wa.me/5516999693292'
    }
    },
];

export const mockPageDatas = {
  home: {
    components: [
      {
        type: "BannerVideo",
        theme: "nex",
        props: {
          title: "Soluções Aéreas para o Agronegócio",
          subtitle: "Atendimento personalizado e expertise em diversas áreas do Direito.",
          url: "/assets/videos/presentation_01.mp4",
          button: {
            text: "Entre em Contato",
            url: "/contato"
          },
          fullWidth: true,
          borderRadius: "0px",
          height: "600px"
        }
      },
      {
        type: "ContentInfo",
        theme: "nex",
        props: {
          contents: [
            {
              title: "Nossa Missão",
              subtitle: "Entendemos que cada caso é único. Dedicamos tempo para compreender suas necessidades e objetivos.",
              text: "Com uma equipe de advogados experientes e qualificados, oferecemos soluções jurídicas inovadoras e eficazes, buscando sempre os melhores resultados para nossos clientes.",
              url: "/img/missao.jpg",
              button: {
                text: "Saiba Mais Sobre Nós",
                url: "/sobre-nos"
              }
            }
          ]
        }
      },
      {
        type: "ServiceList",
        theme: "nex",
        props: {
          services: [
            {
              title: "Direito Civil",
              description: "Atuamos em questões contratuais, responsabilidade civil, direito de família, sucessões e imobiliário.",
              icon: "fa-balance-scale"
            },
            {
              title: "Direito Trabalhista",
              description: "Defendemos os direitos de empregados e empregadores em questões como rescisão de contrato, horas extras, assédio e segurança do trabalho.",
              icon: "fa-briefcase"
            },
            {
              title: "Direito Tributário",
              description: "Oferecemos consultoria e representação em questões tributárias, planejamento fiscal e defesa em processos administrativos e judiciais.",
              icon: "fa-calculator"
            },
            {
              title: "Direito Empresarial",
              description: "Auxiliamos empresas em questões societárias, contratuais, tributárias e recuperação judicial.",
              icon: "fa-building"
            }
          ]
        }
      },
      {
        type: "BannerVideo",
        theme: "nex",
        style: {
          paddingTop: "50px"
        },
        props: {
          video: {
            url: "https://www.example.com/video.mp4",
            opacity: 0.7,
            height: "400px"
          },
          contents: [
            {
              title: "Por que Escolher [Nome do Escritório]?",
              subtitle: "Compromisso com a excelência e resultados.",
              text: "Nossa equipe está preparada para oferecer soluções inovadoras e eficazes para seus desafios jurídicos. Conte com a nossa experiência e dedicação.",
              url: "/contato"
            }
          ]
        }
      },
    ]
  },
  about: {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Sobre Nós',
          subtitle: 'Inovação e Tecnologia em Drones',
          button: {
            text: 'Fale Conosco',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Nossa História',
              subtitle: 'Pioneiros em Soluções Aéreas',
              text: 'A Nexdrones nasceu da paixão pela tecnologia e da visão de revolucionar o agronegócio brasileiro.',
              url: null,
            },
            {
              url: '/assets/images/banners/nex/dji_focus.png',
            }
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'star',
              title: 'Missão',
              description: 'Transformar o agronegócio com tecnologia de ponta',
            },
            {
              icon: 'visibility',
              title: 'Visão',
              description: 'Ser referência em soluções aéreas para agricultura',
            },
            {
              icon: 'favorite',
              title: 'Valores',
              description: 'Inovação, qualidade e compromisso com resultados',
            }
          ],
        },
      },
      {
        type: 'BannerVideo',
        theme: 'nex',
        props: {
          url: '/assets/videos/about_company.mp4',
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              url: '/assets/images/banners/nex/team.png',
              height: '600px'
            },
            {
              title: 'Nossa Equipe',
              subtitle: 'Especialistas em Tecnologia',
              text: 'Contamos com profissionais altamente qualificados e certificados para garantir a melhor experiência em todas as etapas do seu projeto.',
              button: {
                text: 'Conheça Nossa Equipe',
                url: 'https://wa.me/5516999693292'
              }
            },
          ]
        },
      }
    ],
  },
  drones: {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Drones Profissionais',
          subtitle: 'Tecnologia de Ponta para Sua Operação',
          button: {
            text: 'Ver Catálogo',
            url: '#produtos'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Linha Profissional',
              subtitle: 'Drones para Todas as Necessidades',
              text: 'Oferecemos uma linha completa de drones profissionais para diversos segmentos.',
            },
            {
              url: '/assets/images/banners/nex/dji_focus.png',
            }
          ]
        },
      },
      {
        type: 'BannerVideo',
        theme: 'nex',
        props: {
          url: '/assets/videos/drones_overview.mp4',
        },
      },
      {
        type: 'ProductList',
        theme: 'default',
        props: {
          products: mockProducts
        },
      }
    ],
  },
  'drones/agricolas': {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/secondary.png',
          title: 'Drones Agrícolas',
          subtitle: 'Maximize sua Produtividade',
          button: {
            text: 'Solicitar Demonstração',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Pulverização de Precisão',
              subtitle: 'Tecnologia a Serviço do Campo',
              text: 'Drones especializados para pulverização agrícola com alta precisão e eficiência.',
            },
            {
              url: '/assets/images/banners/nex/drone_pulvering.png',
            }
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'agriculture',
              title: 'Pulverização',
              description: 'Cobertura uniforme e precisa',
            },
            {
              icon: 'eco',
              title: 'Economia',
              description: 'Redução no uso de defensivos',
            },
            {
              icon: 'speed',
              title: 'Eficiência',
              description: 'Maior área coberta por hora',
            }
          ],
        },
      },
      {
        type: 'ProductList',
        theme: 'default',
        props: {
          products: mockProducts.filter(p => p.id === 1)
        },
      }
    ],
  },
  'drones/customer': {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Drones Customizados',
          subtitle: 'Soluções sob medida para sua necessidade',
          button: {
            text: 'Solicitar Demonstração',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Drones Personalizados',
              subtitle: 'Soluções sob medida para sua necessidade',
              text: 'Oferecemos drones personalizados para atender às necessidades específicas de cada cliente. Desde drones para agricultura até drones para defesa, nossa equipe de engenheiros e especialistas está preparada para criar soluções sob medida para você.',
            },
            {
              url: '/assets/images/banners/nex/drone_pulvering.png',
            }
          ]
        },
      },
      {
        type: 'ProductList',
        theme: 'default',
        props: {
          products: mockProducts.filter(p => p.id === 2)
        },
      }
    ],
  },
  services: {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Nossos Serviços',
          subtitle: 'Suporte Completo para Seu Drone',
          button: {
            text: 'Agendar Serviço',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Assistência Especializada',
              subtitle: 'Serviços de Excelência',
              text: 'Oferecemos serviços completos de manutenção, reparo e suporte técnico para sua frota.',
            },
            {
              url: '/assets/images/banners/nex/maintenance.png',
            }
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'build',
              title: 'Manutenção',
              description: 'Preventiva e corretiva',
            },
            {
              icon: 'battery_charging_full',
              title: 'Baterias',
              description: 'Reparo e otimização',
            },
            {
              icon: 'support_agent',
              title: 'Suporte',
              description: 'Atendimento 24/7',
            }
          ],
        },
      },
      {
        type: 'BannerVideo',
        theme: 'nex',
        props: {
          url: '/assets/videos/service_center.mp4',
        },
      }
    ],
  },
  'services/technical-assistance': {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          fullWidth: true,
          borderRadius: '0',
          url: '/assets/images/banners/nex/maintance.png',
          title: 'Especialistas em drones Agras DJI e XAG',
          subtitle: 'Cuidando do seu patrimônio com excelência e inovação',
          button: {
            text: 'Agendar Serviço',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          borderRadius: '30px',
          contents: [
            {
              title: 'Assistência Técnica',
              subtitle: 'Especialistas em Tecnologia',
              text: 'Com uma equipe altamente qualificada e anos de experiência, nosso departamento de assistência técnica DJI e Xag oferece soluções rápidas e eficientes para todos os seus equipamentos. Contamos com ferramentas de última geração e um vasto estoque de peças originais, garantindo a pronta entrega do seu drone em perfeitas condições.',
              button: {
                text: 'Agendar Serviço',
                url: 'https://wa.me/5516999693292'
              }
            },
            {

              url: '/assets/images/banners/nex/fixing.png',
              height: '400px'
            },
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'build',
              title: 'Manutenção Preventiva',
              description: 'Evite problemas futuros',
            },
            {
              icon: 'settings',
              title: 'Manutenção Corretiva',
              description: 'Resolva problemas existentes',
            }
          ],
        },
      }
    ],
  },
  'services/battery-repair': {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          fullWidth: true,
          borderRadius: '0',
          url: '/assets/images/banners/nex/maintance_battery.png',
          title: 'Reparo de Baterias',
          subtitle: 'Temos a solução completa para qualquer problema de baterias, a qual você necessita, deixa com quem entende do assunto que é Nexdrones',
          button: {
            text: 'Agendar Serviço',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          borderRadius: '30px',
          contents: [
            {
              title: 'Reparo de Baterias',
              subtitle: 'Especialistas em recuperação de baterias',
              text: 'Com uma equipe altamente qualificada e anos de experiência, nosso departamento de assistência técnica DJI e Xag oferece soluções rápidas e eficientes para todos os seus equipamentos. Contamos com ferramentas de última geração e um vasto estoque de peças originais, garantindo a pronta entrega do seu drone em perfeitas condições.',
              button: {
                text: 'Agendar Serviço',
                url: 'https://wa.me/5516999693292'
              }
            },
            {

              url: '/assets/images/banners/nex/battery_fix.png',
              height: '450px'
            },
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'battery_charging_full',
              title: 'Recuperação',
              description: 'Recupere a vida útil da sua bateria',
            },
            {
              icon: 'battery_alert',
              title: 'Diagnóstico',
              description: 'Avaliação completa do estado da bateria',
            }
          ],
        },
      }
    ],
  },
  parts: {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Peças e Componentes',
          subtitle: 'Peças Originais para Seu Drone',
          button: {
            text: 'Ver Catálogo',
            url: '#pecas'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Peças Originais',
              subtitle: 'Garantia de Qualidade',
              text: 'Trabalhamos apenas com peças originais para garantir o melhor desempenho do seu equipamento.',
            },
            {
              url: '/assets/images/banners/nex/parts.png',
            }
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'verified',
              title: 'Originalidade',
              description: 'Peças 100% originais',
            },
            {
              icon: 'local_shipping',
              title: 'Entrega',
              description: 'Envio para todo Brasil',
            },
            {
              icon: 'inventory',
              title: 'Estoque',
              description: 'Disponibilidade imediata',
            }
          ],
        },
      },
      {
        type: 'ProductList',
        theme: 'default',
        props: {
          products: [
            {
              id: 4,
              title: 'Hélice Premium',
              images: [{ isMain: true, url: '/assets/images/products/banner-25.jpg' }],
              price: 299.99,
              discount: 279.99,
              description: 'Hélice de alta performance para drones profissionais',
            },
            {
              id: 5,
              title: 'Bateria de Alta Capacidade',
              images: [{ isMain: true, url: '/assets/images/products/banner-21.jpg' }],
              price: 1999.99,
              discount: 1899.99,
              description: 'Bateria com tecnologia de última geração',
            }
          ]
        },
      }
    ],
  }
};

export const mockPageData = {
  home: {
    components: [
      {
        type: 'BannerVideo',
        theme: 'nex',
        props: {
          video: {
            url: '/assets/videos/presentation_01.mp4',
            height: '700px',
            opacity: 0.5,
          },
          contents: [
            {
              title: 'Nexdrones',
              subtitle: 'A parceira do Agro',
              text: 'Nexdrones é uma empresa de tecnologia que oferece soluções de drones para o mercado de agricultura.',
              url: null,
            }
          ]
        },
        style: {
          paddingTop: '0'
        }
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Nexdrones',
              subtitle: 'A parceira do Agro',
              text: 'Nexdrones é uma empresa de tecnologia que oferece soluções de drones para o mercado de agricultura.',
              url: null,
            },
            
          ]
        },
      },
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Nexdrones',
          subtitle: 'A parceira do Agro',
          button: {
            text: 'Saiba mais',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Nexdrones',
              subtitle: 'A parceira do Agro',
              text: 'Nexdrones é uma empresa de tecnologia que oferece soluções de drones para o mercado de agricultura.',
              url: null,
            },
            {
              title: null,
              subtitle: null,
              text: null,
              url: '/assets/images/banners/nex/dji_focus.png',
            }
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'agriculture',
              title: 'Agricultura',
              description: 'Soluções especializadas para o campo',
            },
            {
              icon: 'security',
              title: 'Defesa',
              description: 'Tecnologia de ponta para segurança',
            },
            {
              icon: 'engineering',
              title: 'Infraestrutura',
              description: 'Monitoramento e inspeção avançados',
            },
            {
              icon: 'support',
              title: 'Suporte 24/7',
              description: 'Assistência técnica especializada',
            },
          ],
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: null,
              subtitle: null,
              text: 'Nexdrones é uma empresa de tecnologia que oferece soluções de drones para o mercado de agricultura. Nossa missão é contribuir para a produtividade de forma sustentável, unindo inovação e respeito ao meio ambiente. ',
              url: null,
            },
            {
              title: 'Nexdrones',
              subtitle: 'A parceira do Agro',
              text: 'Nexdrones é uma empresa de tecnologia que oferece soluções de drones para o mercado de agricultura.',
              url: null,
            },
          ]
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Dji Agras T20',
              subtitle: '3 Baterias Reserva',
              text: 'O DJI Agras T20P pode transportar até 20 litros (20kg) por missão e cobrir 12 hectares por hora e pode dispensar líquidos a taxas de até 6 litros por minuto.  ',
              button: {
                text: 'Saiba mais',
                url: 'https://wa.me/5516999693292'
              }
            },
            {
              url: '/assets/images/banners/nex/drone_pulvering.png',
              height: '600px'
            },
          ]
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Nossa missão',
              subtitle: 'Transformar o agronegócio com tecnologia de ponta',
              url: null,
            },
            {
              title: 'Sobre Nós',
              subtitle: 'Saiba mais sobre a NexDrones',
              text: 'A NexDrones é uma empresa brasileira com mais de 10 anos de experiência em drones, focada em transformar o setor agrícola e industrial por meio de tecnologia inovadora. Nossa missão é contribuir para a produtividade de forma sustentável, unindo inovação e respeito ao meio ambiente. Como pioneiros em drones agrícolas, conquistaram com marcas líderes como DJI e XAG, oferecendo soluções personalizadas para inovação, liberação de biológicos e mapeamento agrícola. Com um histórico de tratamento de milhares de hectares, somos reconhecidos por nossa excelência, eficiência e capacidade de atender às demandas mais complexas. Escolha a NexDrones essa você pode confiar.',
              url: null,
            },
          ]
        },
      },
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          fullWidth: true,
          title: 'Voe para um outro nível',
          subtitle: 'Fale com nosso time.',
          button: {
            text: 'Fale conosco',
            url: 'https://wa.me/5516999693292'
          },
          height: '500px',
          url: '/assets/images/banners/nex/agras_presenting.png',
        },
      },
    ],
  },
  about: {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Sobre Nós',
          subtitle: 'Inovação e Tecnologia em Drones',
          button: {
            text: 'Fale Conosco',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Nossa História',
              subtitle: 'Pioneiros em Soluções Aéreas',
              text: 'A Nexdrones nasceu da paixão pela tecnologia e da visão de revolucionar o agronegócio brasileiro.',
              url: null,
            },
            {
              url: '/assets/images/banners/nex/dji_focus.png',
            }
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'star',
              title: 'Missão',
              description: 'Transformar o agronegócio com tecnologia de ponta',
            },
            {
              icon: 'visibility',
              title: 'Visão',
              description: 'Ser referência em soluções aéreas para agricultura',
            },
            {
              icon: 'favorite',
              title: 'Valores',
              description: 'Inovação, qualidade e compromisso com resultados',
            }
          ],
        },
      },
      {
        type: 'BannerVideo',
        theme: 'nex',
        props: {
          url: '/assets/videos/about_company.mp4',
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              url: '/assets/images/banners/nex/team.png',
              height: '600px'
            },
            {
              title: 'Nossa Equipe',
              subtitle: 'Especialistas em Tecnologia',
              text: 'Contamos com profissionais altamente qualificados e certificados para garantir a melhor experiência em todas as etapas do seu projeto.',
              button: {
                text: 'Conheça Nossa Equipe',
                url: 'https://wa.me/5516999693292'
              }
            },
          ]
        },
      }
    ],
  },
  drones: {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Drones Profissionais',
          subtitle: 'Tecnologia de Ponta para Sua Operação',
          button: {
            text: 'Ver Catálogo',
            url: '#produtos'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Linha Profissional',
              subtitle: 'Drones para Todas as Necessidades',
              text: 'Oferecemos uma linha completa de drones profissionais para diversos segmentos.',
            },
            {
              url: '/assets/images/banners/nex/dji_focus.png',
            }
          ]
        },
      },
      {
        type: 'BannerVideo',
        theme: 'nex',
        props: {
          url: '/assets/videos/drones_overview.mp4',
        },
      },
      {
        type: 'ProductList',
        theme: 'default',
        props: {
          products: mockProducts
        },
      }
    ],
  },
  'drones/agricolas': {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/secondary.png',
          title: 'Drones Agrícolas',
          subtitle: 'Maximize sua Produtividade',
          button: {
            text: 'Solicitar Demonstração',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Pulverização de Precisão',
              subtitle: 'Tecnologia a Serviço do Campo',
              text: 'Drones especializados para pulverização agrícola com alta precisão e eficiência.',
            },
            {
              url: '/assets/images/banners/nex/drone_pulvering.png',
            }
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'agriculture',
              title: 'Pulverização',
              description: 'Cobertura uniforme e precisa',
            },
            {
              icon: 'eco',
              title: 'Economia',
              description: 'Redução no uso de defensivos',
            },
            {
              icon: 'speed',
              title: 'Eficiência',
              description: 'Maior área coberta por hora',
            }
          ],
        },
      },
      {
        type: 'ProductList',
        theme: 'default',
        props: {
          products: mockProducts.filter(p => p.id === 1)
        },
      }
    ],
  },
  'drones/customer': {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Drones Customizados',
          subtitle: 'Soluções sob medida para sua necessidade',
          button: {
            text: 'Solicitar Demonstração',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Drones Personalizados',
              subtitle: 'Soluções sob medida para sua necessidade',
              text: 'Oferecemos drones personalizados para atender às necessidades específicas de cada cliente. Desde drones para agricultura até drones para defesa, nossa equipe de engenheiros e especialistas está preparada para criar soluções sob medida para você.',
            },
            {
              url: '/assets/images/banners/nex/drone_pulvering.png',
            }
          ]
        },
      },
      {
        type: 'ProductList',
        theme: 'default',
        props: {
          products: mockProducts.filter(p => p.id === 2)
        },
      }
    ],
  },
  services: {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Nossos Serviços',
          subtitle: 'Suporte Completo para Seu Drone',
          button: {
            text: 'Agendar Serviço',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Assistência Especializada',
              subtitle: 'Serviços de Excelência',
              text: 'Oferecemos serviços completos de manutenção, reparo e suporte técnico para sua frota.',
            },
            {
              url: '/assets/images/banners/nex/maintenance.png',
            }
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'build',
              title: 'Manutenção',
              description: 'Preventiva e corretiva',
            },
            {
              icon: 'battery_charging_full',
              title: 'Baterias',
              description: 'Reparo e otimização',
            },
            {
              icon: 'support_agent',
              title: 'Suporte',
              description: 'Atendimento 24/7',
            }
          ],
        },
      },
      {
        type: 'BannerVideo',
        theme: 'nex',
        props: {
          url: '/assets/videos/service_center.mp4',
        },
      }
    ],
  },
  'services/technical-assistance': {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          fullWidth: true,
          borderRadius: '0',
          url: '/assets/images/banners/nex/maintance.png',
          title: 'Especialistas em drones Agras DJI e XAG',
          subtitle: 'Cuidando do seu patrimônio com excelência e inovação',
          button: {
            text: 'Agendar Serviço',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          borderRadius: '30px',
          contents: [
            {
              title: 'Assistência Técnica',
              subtitle: 'Especialistas em Tecnologia',
              text: 'Com uma equipe altamente qualificada e anos de experiência, nosso departamento de assistência técnica DJI e Xag oferece soluções rápidas e eficientes para todos os seus equipamentos. Contamos com ferramentas de última geração e um vasto estoque de peças originais, garantindo a pronta entrega do seu drone em perfeitas condições.',
              button: {
                text: 'Agendar Serviço',
                url: 'https://wa.me/5516999693292'
              }
            },
            {

              url: '/assets/images/banners/nex/fixing.png',
              height: '400px'
            },
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'build',
              title: 'Manutenção Preventiva',
              description: 'Evite problemas futuros',
            },
            {
              icon: 'settings',
              title: 'Manutenção Corretiva',
              description: 'Resolva problemas existentes',
            }
          ],
        },
      }
    ],
  },
  'services/battery-repair': {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          fullWidth: true,
          borderRadius: '0',
          url: '/assets/images/banners/nex/maintance_battery.png',
          title: 'Reparo de Baterias',
          subtitle: 'Temos a solução completa para qualquer problema de baterias, a qual você necessita, deixa com quem entende do assunto que é Nexdrones',
          button: {
            text: 'Agendar Serviço',
            url: 'https://wa.me/5516999693292'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          borderRadius: '30px',
          contents: [
            {
              title: 'Reparo de Baterias',
              subtitle: 'Especialistas em recuperação de baterias',
              text: 'Com uma equipe altamente qualificada e anos de experiência, nosso departamento de assistência técnica DJI e Xag oferece soluções rápidas e eficientes para todos os seus equipamentos. Contamos com ferramentas de última geração e um vasto estoque de peças originais, garantindo a pronta entrega do seu drone em perfeitas condições.',
              button: {
                text: 'Agendar Serviço',
                url: 'https://wa.me/5516999693292'
              }
            },
            {

              url: '/assets/images/banners/nex/battery_fix.png',
              height: '450px'
            },
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'battery_charging_full',
              title: 'Recuperação',
              description: 'Recupere a vida útil da sua bateria',
            },
            {
              icon: 'battery_alert',
              title: 'Diagnóstico',
              description: 'Avaliação completa do estado da bateria',
            }
          ],
        },
      }
    ],
  },
  parts: {
    components: [
      {
        type: 'BannerPrimary',
        theme: 'nex',
        props: {
          url: '/assets/images/banners/nex/primary.png',
          title: 'Peças e Componentes',
          subtitle: 'Peças Originais para Seu Drone',
          button: {
            text: 'Ver Catálogo',
            url: '#pecas'
          }
        },
      },
      {
        type: 'ContentInfo',
        theme: 'nex',
        props: {
          contents: [
            {
              title: 'Peças Originais',
              subtitle: 'Garantia de Qualidade',
              text: 'Trabalhamos apenas com peças originais para garantir o melhor desempenho do seu equipamento.',
            },
            {
              url: '/assets/images/banners/nex/parts.png',
            }
          ]
        },
      },
      {
        type: 'ServiceList',
        theme: 'default',
        props: {
          services: [
            {
              icon: 'verified',
              title: 'Originalidade',
              description: 'Peças 100% originais',
            },
            {
              icon: 'local_shipping',
              title: 'Entrega',
              description: 'Envio para todo Brasil',
            },
            {
              icon: 'inventory',
              title: 'Estoque',
              description: 'Disponibilidade imediata',
            }
          ],
        },
      },
      {
        type: 'ProductList',
        theme: 'default',
        props: {
          products: [
            {
              id: 4,
              title: 'Hélice Premium',
              images: [{ isMain: true, url: '/assets/images/products/banner-25.jpg' }],
              price: 299.99,
              discount: 279.99,
              description: 'Hélice de alta performance para drones profissionais',
            },
            {
              id: 5,
              title: 'Bateria de Alta Capacidade',
              images: [{ isMain: true, url: '/assets/images/products/banner-21.jpg' }],
              price: 1999.99,
              discount: 1899.99,
              description: 'Bateria com tecnologia de última geração',
            }
          ]
        },
      }
    ],
  }
};