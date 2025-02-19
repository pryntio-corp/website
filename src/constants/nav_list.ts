import {
  BoxesIcon,
  LayoutDashboard,
  ListIcon,
  PersonStanding
} from 'lucide-react';

import { INavigation } from '@/types/INavigation';

export const navList: INavigation[] = [
  {
    title: 'Dashboard',
    url: '/',
    icon: LayoutDashboard
  },
  {
    title: 'Clientes',
    url: '/customer',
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