"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Home,
  FileText,
  User,
  MessageSquare,
  Globe,
  PenTool,
  CheckCircle,
  Mail,
  Phone,
  LogOut,
} from "lucide-react";
import { ReactNode, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import Image from "next/image";

interface Tool {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  available: boolean;
}

const tools: Tool[] = [
  {
    id: "profile-setup",
    title: "Profile Setup",
    description: "Set up your business context for personalized content",
    icon: <User className="h-6 w-6" />,
    available: true,
  },
  {
    id: "offer-creation",
    title: "Offer Creation",
    description: "Create irresistible offers that convert",
    icon: <PenTool className="h-6 w-6" />,
    available: true,
  },
  {
    id: "offer-review",
    title: "Offer Review",
    description: "Get expert feedback on your offers",
    icon: <CheckCircle className="h-6 w-6" />,
    available: true,
  },
  {
    id: "landing-page",
    title: "Landing Page Copywriter",
    description: "Create high-converting landing page copy",
    icon: <Globe className="h-6 w-6" />,
    available: true,
  },
  {
    id: "vsl-creator",
    title: "VSL Script Creation",
    description: "Create compelling Video Sales Letter scripts",
    icon: <FileText className="h-6 w-6" />,
    available: true,
  },
  {
    id: "cold-email",
    title: "Cold Email Reviewer",
    description: "Get feedback on your cold emails",
    icon: <Mail className="h-6 w-6" />,
    available: true,
  },
  {
    id: "email-marketing",
    title: "Email Marketing Scripts",
    description: "Craft engaging email sequences",
    icon: <Mail className="h-6 w-6" />,
    available: true,
  },
  {
    id: "sales-call",
    title: "Sales Call Reviewer",
    description: "Get expert feedback on sales call transcripts",
    icon: <Phone className="h-6 w-6" />,
    available: true,
  },
  {
    id: "sales-script",
    title: "Sales Script Creation",
    description: "Build winning sales conversation scripts",
    icon: <MessageSquare className="h-6 w-6" />,
    available: true,
  },
];

interface DashboardLayoutProps {
  children?: ReactNode;
  onToolSelect?: (toolId: string) => void;
}

function UserSection() {
  const router = useRouter();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    // Get initial user
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const handleSignOut = async () => {
    setIsLoading(true);
    await supabase.auth.signOut();
    router.push("/signin");
    setIsLoading(false);
  };

  const userEmail = user?.email || "Loading...";
  const userInitial = user?.email?.charAt(0).toUpperCase() || "U";

  return (
    <>
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-medium text-white">
          {userInitial}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">{userEmail}</p>
          <p className="text-xs text-slate-400">Agency Owner</p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleSignOut}
        disabled={isLoading}
        className="mt-2 w-full justify-start text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-50"
      >
        <LogOut className="mr-2 h-4 w-4" />
        {isLoading ? "Signing out..." : "Sign Out"}
      </Button>
    </>
  );
}

function DashboardContent({ children, onToolSelect }: DashboardLayoutProps) {
  const handleToolClick = (toolId: string) => {
    if (onToolSelect) {
      onToolSelect(toolId);
    }
  };

  return (
    <>
        <Sidebar className="border-r border-slate-800 bg-slate-900">
          <SidebarHeader className="border-b border-slate-800 p-4">
            <div className="flex items-center gap-3">
              <Image 
                src="/logo-aip.png" 
                alt="The AI Partner Logo" 
                width={40} 
                height={40}
                className="rounded-lg"
              />
              <span className="text-xl font-semibold text-white">theaipartner</span>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <SidebarMenu>
              <div className="px-3 py-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Dashboard
                </p>
              </div>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white">
                    <Home className="h-4 w-4" />
                    Dashboard
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
              
              <div className="px-3 py-2 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  My Content
                </p>
              </div>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white">
                    <FileText className="h-4 w-4" />
                    All Content
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
              
              <div className="px-3 py-2 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Business Tools
                </p>
              </div>
              {tools.map((tool) => (
                <SidebarMenuItem key={tool.id}>
                  <SidebarMenuButton asChild>
                    <button 
                      onClick={() => handleToolClick(tool.id)}
                      disabled={!tool.available}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm",
                        tool.available
                          ? "text-slate-300 hover:bg-slate-800 hover:text-white"
                          : "cursor-not-allowed text-slate-600"
                      )}
                    >
                      <span className={cn(
                        "h-4 w-4",
                        !tool.available && "opacity-50"
                      )}>
                        {tool.icon}
                      </span>
                      {tool.title}
                    </button>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          
          <SidebarFooter className="border-t border-slate-800 p-4">
            <UserSection />
          </SidebarFooter>
        </Sidebar>
        
        <SidebarInset>
          <header className="flex h-14 items-center gap-4 border-b border-slate-800 bg-slate-900 px-4">
            <SidebarTrigger className="text-slate-400 hover:text-white" />
          </header>
          
          <main className="flex-1 overflow-auto bg-slate-950">
          {children || (
            <div className="p-8">
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-white">Welcome to theaipartner</h1>
                <p className="mt-2 text-lg text-slate-400">
                  Your complete business toolkit for building and scaling a profitable marketing agency.
                  Create VSL scripts, sales materials, and marketing content with our expert team.
                </p>
              </div>
              
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-white">Business Tools</h2>
                <p className="text-sm text-slate-400">Choose a tool to begin</p>
              </div>
              
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool) => (
                  <Card 
                    key={tool.id} 
                    className={cn(
                      "border-slate-800 bg-slate-900 transition-all",
                      tool.available
                        ? "cursor-pointer hover:border-blue-600 hover:bg-slate-800"
                        : "cursor-not-allowed opacity-60"
                    )}
                    onClick={() => tool.available && handleToolClick(tool.id)}
                  >
                    <CardHeader>
                      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-600/10 text-blue-500">
                        {tool.icon}
                      </div>
                      <CardTitle className="text-lg text-white">{tool.title}</CardTitle>
                      <CardDescription className="text-slate-400">
                        {tool.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        className={cn(
                          "w-full",
                          tool.available
                            ? "bg-blue-600 text-white hover:bg-blue-700"
                            : "bg-slate-800 text-slate-600"
                        )}
                        disabled={!tool.available}
                      >
                        {tool.available ? "Launch Tool →" : "Coming Soon"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
          </main>
        </SidebarInset>
    </>
  );
}

export function DashboardLayout({ children, onToolSelect }: DashboardLayoutProps) {
  return (
    <SidebarProvider defaultOpen={true}>
      <DashboardContent onToolSelect={onToolSelect}>
        {children}
      </DashboardContent>
    </SidebarProvider>
  );
}
