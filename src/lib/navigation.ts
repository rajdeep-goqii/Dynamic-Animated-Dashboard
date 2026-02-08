import type { ComponentType } from 'react';
import {
  Layers,
  Database,
  Cpu,
  Network,
  Shield,
  Activity,
  Code,
  Box,
  Home,
  Settings,
  User,
  FileText,
  Globe,
  Terminal,
  Package,
  Folder,
} from 'lucide-react';

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  DATABASE: '/database',
  PROCESSOR: '/processor',
  NETWORK: '/network',
  SECURITY: '/security',
  ANALYTICS: '/analytics',
  CODE: '/code',
  COMPONENTS: '/components',
  PROFILE: '/profile',
  SETTINGS: '/settings',
  THREE_DEMO: '/three-demo',
  DOCS: '/docs',
  API: '/api',
  MONITORING: '/monitoring',
  TERMINAL: '/terminal',
  PACKAGES: '/packages',
  FILES: '/files',
  REPORTS: '/reports',
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RoutePath = typeof ROUTES[RouteKey];

export interface NavigationItem {
  id: string;
  label: string;
  path: RoutePath;
  icon: ComponentType<{ className?: string }>;
  badge?: string | number;
  description?: string;
}

export interface NavigationGroup {
  title?: string;
  items: NavigationItem[];
}

const mainNavigationItems: NavigationItem[] = [
  {
    id: 'home',
    label: 'Home',
    path: ROUTES.HOME,
    icon: Home,
    description: 'Home page',
  },
  {
    id: 'dashboard',
    label: 'Dashboard',
    path: ROUTES.DASHBOARD,
    icon: Layers,
    description: 'Overview and main dashboard',
  },
  {
    id: 'database',
    label: 'Database',
    path: ROUTES.DATABASE,
    icon: Database,
    badge: '3',
    description: 'Database management',
  },
  {
    id: 'processor',
    label: 'Processor',
    path: ROUTES.PROCESSOR,
    icon: Cpu,
    description: 'Processor monitoring',
  },
  {
    id: 'network',
    label: 'Network',
    path: ROUTES.NETWORK,
    icon: Network,
    badge: 'LIVE',
    description: 'Network status and monitoring',
  },
  {
    id: 'security',
    label: 'Security',
    path: ROUTES.SECURITY,
    icon: Shield,
    description: 'Security settings and logs',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    path: ROUTES.ANALYTICS,
    icon: Activity,
    description: 'Analytics and metrics',
  },
  {
    id: 'code',
    label: 'Code',
    path: ROUTES.CODE,
    icon: Code,
    description: 'Code editor and repository',
  },
  {
    id: 'components',
    label: 'Components',
    path: ROUTES.COMPONENTS,
    icon: Box,
    description: 'UI components library',
  },
];

const secondaryNavigationItems: NavigationItem[] = [
  {
    id: 'three-demo',
    label: '3D Demo',
    path: ROUTES.THREE_DEMO,
    icon: Globe,
    description: '3D visualization demos',
  },
  {
    id: 'terminal',
    label: 'Terminal',
    path: ROUTES.TERMINAL,
    icon: Terminal,
    description: 'Command terminal',
  },
  {
    id: 'packages',
    label: 'Packages',
    path: ROUTES.PACKAGES,
    icon: Package,
    description: 'Package management',
  },
  {
    id: 'files',
    label: 'Files',
    path: ROUTES.FILES,
    icon: Folder,
    description: 'File browser',
  },
  {
    id: 'reports',
    label: 'Reports',
    path: ROUTES.REPORTS,
    icon: FileText,
    description: 'System reports',
  },
];

const userNavigationItems: NavigationItem[] = [
  {
    id: 'profile',
    label: 'Profile',
    path: ROUTES.PROFILE,
    icon: User,
    description: 'User profile',
  },
  {
    id: 'settings',
    label: 'Settings',
    path: ROUTES.SETTINGS,
    icon: Settings,
    description: 'Application settings',
  },
];

export function getNavigationItems(
  group?: 'main' | 'secondary' | 'user' | 'all'
): NavigationItem[] {
  switch (group) {
    case 'main':
      return mainNavigationItems;
    case 'secondary':
      return secondaryNavigationItems;
    case 'user':
      return userNavigationItems;
    case 'all':
    default:
      return [
        ...mainNavigationItems,
        ...secondaryNavigationItems,
        ...userNavigationItems,
      ];
  }
}

export function getNavigationGroups(): NavigationGroup[] {
  return [
    {
      title: 'Main',
      items: mainNavigationItems,
    },
    {
      title: 'Tools',
      items: secondaryNavigationItems,
    },
    {
      title: 'Account',
      items: userNavigationItems,
    },
  ];
}

export function getNavigationItemById(
  id: string
): NavigationItem | undefined {
  return getNavigationItems('all').find((item) => item.id === id);
}

export function getNavigationItemByPath(
  path: string
): NavigationItem | undefined {
  return getNavigationItems('all').find((item) => item.path === path);
}

export function isActiveRoute(
  currentPath: string,
  targetPath: string,
  exact = false
): boolean {
  if (exact) {
    return currentPath === targetPath;
  }

  if (targetPath === '/') {
    return currentPath === '/';
  }

  return currentPath.startsWith(targetPath);
}

export function matchRoute(
  currentPath: string,
  pattern: string | RegExp
): boolean {
  if (typeof pattern === 'string') {
    const regexPattern = pattern
      .replace(/\*/g, '.*')
      .replace(/\//g, '\\/')
      .replace(/\?/g, '.');
    
    const regex = new RegExp(`^${regexPattern}$`);
    return regex.test(currentPath);
  }
  
  return pattern.test(currentPath);
}

export function getActiveNavigationItem(
  currentPath: string,
  items?: NavigationItem[]
): NavigationItem | undefined {
  const navigationItems = items || getNavigationItems('all');
  
  const exactMatch = navigationItems.find(
    (item) => item.path === currentPath
  );
  
  if (exactMatch) {
    return exactMatch;
  }

  const partialMatch = navigationItems.find((item) =>
    isActiveRoute(currentPath, item.path)
  );
  
  return partialMatch;
}

export function buildPath(
  route: RoutePath,
  params?: Record<string, string | number>
): string {
  if (!params) {
    return route;
  }

  let path = route;
  Object.entries(params).forEach(([key, value]) => {
    path = path.replace(`:${key}`, String(value)) as RoutePath;
  });

  return path;
}

export function buildQueryString(
  params: Record<string, string | number | boolean | undefined | null>
): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `?${queryString}` : '';
}

export function buildUrl(
  route: RoutePath,
  pathParams?: Record<string, string | number>,
  queryParams?: Record<string, string | number | boolean | undefined | null>
): string {
  const path = buildPath(route, pathParams);
  const query = queryParams ? buildQueryString(queryParams) : '';
  return `${path}${query}`;
}

export function parseQueryString(
  search: string
): Record<string, string> {
  const params = new URLSearchParams(search);
  const result: Record<string, string> = {};

  params.forEach((value, key) => {
    result[key] = value;
  });

  return result;
}

export const navigationUtils = {
  getNavigationItems,
  getNavigationGroups,
  getNavigationItemById,
  getNavigationItemByPath,
  getActiveNavigationItem,
  isActiveRoute,
  matchRoute,
  buildPath,
  buildQueryString,
  buildUrl,
  parseQueryString,
};
