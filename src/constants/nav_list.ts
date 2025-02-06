import {
  BoxesIcon,
  LayoutDashboard,
  ListIcon,
  PersonStanding
} from 'lucide-react';

import { INavigation } from '@/models/INavigation';

export const navList: INavigation[] = [
  {
    title: 'Dashboard',
    url: '/app/',
    icon: LayoutDashboard
  },
  {
    title: 'Contatos',
    url: '#',
    icon: PersonStanding
  },
  {
    title: 'Pedidos',
    url: '#',
    icon: ListIcon,
  },
  {
    title: 'Produtos',
    url: '#',
    icon: BoxesIcon,
  },
]