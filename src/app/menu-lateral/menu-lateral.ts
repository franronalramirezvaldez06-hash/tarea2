import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  badge?: number;
}

@Component({
  selector: 'app-menu-lateral',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './menu-lateral.html',
  styleUrls: ['./menu-lateral.css']
})
export class MenuLateralComponent {

  mainMenu: NavItem[] = [
    { label: 'Dashboard',    route: '/dashboard',    icon: 'grid' },
    { label: 'Facturas',     route: '/facturas',     icon: 'file-text', badge: 3 },
    { label: 'Tarjetas',     route: '/tarjetas',     icon: 'credit-card' },
    { label: 'Transacción',  route: '/transaccion',  icon: 'refresh-cw' },
    { label: 'Estadísticas', route: '/estadisticas', icon: 'bar-chart-2' },
  ];

  otherMenu: NavItem[] = [
    { label: 'Configuración', route: '/configuracion', icon: 'settings' },
    { label: 'Ayuda',         route: '/ayuda',          icon: 'help-circle' },
  ];

  /* SVG paths por nombre de ícono */
  icons: Record<string, string> = {
    'grid':        'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
    'file-text':   'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8m8 4H8m2-8H8',
    'credit-card': 'M1 4h22v16H1zM1 10h22',
    'refresh-cw':  'M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15',
    'bar-chart-2': 'M18 20V10M12 20V4M6 20v-6',
    'settings':    'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7.07-1.07a7 7 0 0 0 .14-1 7 7 0 0 0-.14-.93l2-1.56a.5.5 0 0 0 .12-.63l-1.88-3.26a.5.5 0 0 0-.61-.22l-2.35.95a7.3 7.3 0 0 0-1.62-.94l-.36-2.49A.49.49 0 0 0 13 4h-3.76a.49.49 0 0 0-.49.42l-.36 2.49a7.3 7.3 0 0 0-1.62.94l-2.35-.95a.5.5 0 0 0-.61.22L2.93 10.38a.49.49 0 0 0 .12.63l2 1.56a7.14 7.14 0 0 0-.05.93 7.14 7.14 0 0 0 .05.93l-2 1.56a.49.49 0 0 0-.12.63l1.88 3.26a.5.5 0 0 0 .61.22l2.35-.95a7.3 7.3 0 0 0 1.62.94l.36 2.49c.06.24.27.42.52.42h3.76c.25 0 .46-.18.52-.42l.36-2.49a7.3 7.3 0 0 0 1.62-.94l2.35.95a.5.5 0 0 0 .61-.22l1.88-3.26a.49.49 0 0 0-.12-.63l-2.01-1.56z',
    'help-circle': 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-6v.01M12 7a3 3 0 0 1 1 5.83c-.55.17-1 .67-1 1.17',
  };

  getPath(icon: string): string {
    return this.icons[icon] ?? '';
  }
}