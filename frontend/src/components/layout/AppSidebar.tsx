'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Megaphone,
  Settings,
  LogOut,
  Mail,
  Linkedin,
  ChevronRight,
} from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import { signOut } from '@/lib/auth';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  SidebarFooter,
  SidebarHeader,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';

const navigation = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'Leads', url: '/leads', icon: Users },
  { title: 'Campaigns', url: '/campaigns', icon: Megaphone },
  { title: 'Messages', url: '/messages', icon: Mail },
  { title: 'LinkedIn Accounts', url: '/linkedin', icon: Linkedin },
  { title: 'Settings', url: '/settings', icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const pathname = usePathname();
  const { user, setAuthenticated, setUser, campaigns } = useAppStore();
  const router = useRouter();
  const isCollapsed = state === 'collapsed';
  const messagesCount = campaigns.reduce((acc, c) => acc + (c.messages ?? 0), 0);

  const handleLogout = async () => {
    try {
      await signOut();
      setUser(null);
      setAuthenticated(false);
      toast({
        title: 'Signed out',
        description: "You've been logged out successfully.",
      });
      router.push('/login');
    } catch (error) {
      console.error('Failed to sign out:', error);
      toast({
        title: 'Logout failed',
        description: 'Something went wrong.',
        variant: 'destructive',
      });
    }
  };

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname?.startsWith(path);
  };

  const getNavClasses = (path: string) => {
    const baseClasses =
      'w-full justify-start gap-3 transition-all duration-200 h-11';
    return isActive(path)
      ? `${baseClasses} bg-primary/10 text-primary border-r-2 border-primary font-medium shadow-sm`
      : `${baseClasses} text-muted-foreground hover:text-foreground hover:bg-muted/50`;
  };

  return (
    <Sidebar
      className={`${
        isCollapsed ? 'w-16' : 'w-64'
      } transition-all duration-300 border-r border-sidebar-border bg-sidebar shadow-lg`}
      collapsible="icon"
    >
      {/* Header */}
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center shadow-sm">
            <Mail className="w-4 h-4 text-white" />
          </div>
          {!isCollapsed && (
            <div>
              <h2 className="font-bold text-lg bg-gradient-primary bg-clip-text text-transparent">
                Linkbird
              </h2>
              <p className="text-xs text-muted-foreground">Lead Management</p>
            </div>
          )}
        </div>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent className="px-3 py-4">
        <SidebarGroup>
          <SidebarGroupLabel
            className={`px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider ${
              isCollapsed ? 'sr-only' : ''
            }`}
          >
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent className="mt-2">
            <SidebarMenu className="space-y-1">
              {navigation.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.url} className={getNavClasses(item.url)}>
                      <item.icon
                        className={`${
                          isCollapsed ? 'w-5 h-5' : 'w-4 h-4'
                        } flex-shrink-0`}
                      />
                      {!isCollapsed && (
                        <>
                          <span className="flex-1 flex items-center gap-2">
                            {item.title}
                            {item.title === 'Messages' && messagesCount > 0 && (
                              <Badge
                                variant="destructive"
                                className="px-1.5 py-0 text-[10px] rounded"
                              >
                                {messagesCount > 9 ? '10+' : messagesCount}
                              </Badge>
                            )}
                          </span>
                          {isActive(item.url) && (
                            <ChevronRight className="w-3 h-3 opacity-60" />
                          )}
                        </>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="p-3 border-t border-sidebar-border">
        {user && (
          <div
            className={`flex items-center gap-3 p-2 rounded-lg bg-muted/30 ${
              isCollapsed ? 'justify-center' : ''
            }`}
          >
            <Avatar className="w-8 h-8">
              <AvatarImage src={user?.avatar ?? ''} alt={user?.name ?? 'User'} />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                {user?.name?.charAt(0) ?? 'U'}
              </AvatarFallback>
            </Avatar>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {user?.name ?? 'Unknown User'}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {user?.email ?? ''}
                </p>
              </div>
            )}
          </div>
        )}

        {!isCollapsed && (
          <>
            <Separator className="my-2" />
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            >
              <LogOut className="w-4 h-4" />
              Sign out
            </Button>
          </>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
