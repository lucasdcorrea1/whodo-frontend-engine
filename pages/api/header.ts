import { NextApiRequest, NextApiResponse } from 'next';

// Interface para os dados do header
interface HeaderData {
  logo: {
    text: string;
    image?: string;
  };
  menuItems: Array<{
    id: string;
    label: string;
    href: string;
  }>;
}

// Simulação de dados do header (em produção, viria do banco de dados)
const headerData: HeaderData = {
  logo: {
    text: "Whodo",
    image: "https://whodo-bucket-s3.s3.amazonaws.com/images/1743202208147726719_brillify.png"
  },
  menuItems: [
    {
      id: "1",
      label: "Início",
      href: "/"
    },
    {
      id: "2", 
      label: "Produtos",
      href: "/produtos"
    },
    {
      id: "3",
      label: "Sobre",
      href: "/sobre"
    },
    {
      id: "4",
      label: "Contato", 
      href: "/contato"
    }
  ]
};

export default function handler(req: NextApiRequest, res: NextApiResponse<HeaderData>) {
  if (req.method === 'GET') {
    // Simular delay de rede (opcional)
    setTimeout(() => {
      res.status(200).json(headerData);
    }, 500);
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

