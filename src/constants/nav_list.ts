import {
  BoxesIcon,
  Contact,
  Files,
  LayoutDashboard,
  MessagesSquare,
  PersonStanding,
  ReceiptText,
  UserCircle,
} from 'lucide-react';

import { INavigation } from '@/types/INavigation';

export const navList: INavigation[] = [
  {
    title: 'Dashboard',
    url: '/',
    icon: LayoutDashboard
  },
  {
    title: 'Contatos',
    url: '/contacts',
    icon: Contact
  },
  {
    title: 'Orçamentos',
    url: '/budget',
    icon: ReceiptText,
  },
  {
    title: 'Orders',
    url: '/orders',
    icon: BoxesIcon,
  },
  {
    title: 'Produtos',
    url: '/products',
    icon: BoxesIcon,
  },
  {
    title: 'Fornecedores',
    url: '/suppliers',
    icon: UserCircle,
  },
  {
    title: 'Financeiro',
    url: '/financial',
    icon: BoxesIcon,
  },
  {
    title: 'Usuários',
    url: '/users',
    icon: PersonStanding
  },
  {
    title: 'Relatórios',
    url: '/reports',
    icon: Files,
  },
  {
    title: 'Chat',
    url: '/chat',
    icon: MessagesSquare,
  },
]