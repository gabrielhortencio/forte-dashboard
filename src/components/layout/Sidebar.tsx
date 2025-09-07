'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  Home,
  Briefcase,
  Users,
  Package,
  CheckSquare,
  AlertTriangle,
  FileText,
  Activity,
  Rss,
  Settings,
  Box,
} from 'lucide-react';

const sidebarItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/boxes', label: 'Boxes', icon: Box },
  { href: '/teams', label: 'Teams', icon: Users },
  { href: '/inventory', label: 'Inventory', icon: Package },
  { href: '/approvals', label: 'Approvals', icon: CheckSquare },
  { href: '/sla-alerts', label: 'SLA Alerts', icon: AlertTriangle },
  { href: '/reports', label: 'Reports', icon: FileText },
  { href: '/audit-log', label: 'Audit Log', icon: Activity },
  { href: '/live-feed', label: 'Live Feed', icon: Rss },
  { href: '/settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className={cn('flex h-full w-64 flex-col bg-[#111111] text-white', className)}>
      <div className="flex h-16 items-center px-6">
        <h1 className="text-xl font-bold text-[#F59E0B]">FORTE</h1>
        <span className="ml-2 text-sm text-gray-400">Fibra Óptica Underground</span>
      </div>
      
      <nav className="flex-1 space-y-1 px-3 py-4">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-[#F59E0B] text-white'
                  : 'text-gray-300 hover:bg-[#1F2937] hover:text-white'
              )}
            >
              <Icon className="mr-3 h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

