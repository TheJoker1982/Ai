import {
  Bitcoin,
  Calculator,
  MessageSquare,
  Network,
  Search,
  Key,
  Wallet,
  Database,
  FileText,
  Settings,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { useLocation } from "wouter";

const cryptoTools = [
  {
    title: "AI Assistant",
    url: "/",
    icon: MessageSquare,
  },
  {
    title: "Address Analysis",
    url: "/address",
    icon: Search,
  },
  {
    title: "Transaction Builder",
    url: "/transaction",
    icon: Network,
  },
  {
    title: "Key Derivation",
    url: "/keys",
    icon: Key,
  },
  {
    title: "Wallet Tools",
    url: "/wallet",
    icon: Wallet,
  },
];

const analysisTools = [
  {
    title: "Blockchain Explorer",
    url: "/explorer",
    icon: Database,
  },
  {
    title: "Math Calculator",
    url: "/calculator",
    icon: Calculator,
  },
  {
    title: "Knowledge Base",
    url: "/knowledge",
    icon: FileText,
  },
];

export function AppSidebar() {
  const [location] = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <Bitcoin className="h-8 w-8 text-primary" />
          <div>
            <h2 className="text-lg font-semibold">Bitcoin AI</h2>
            <p className="text-xs text-muted-foreground">Crypto Assistant</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Crypto Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {cryptoTools.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>Analysis</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {analysisTools.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={location === item.url}
                    data-testid={`nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild data-testid="nav-settings">
                  <a href="/settings">
                    <Settings />
                    <span>Settings</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
