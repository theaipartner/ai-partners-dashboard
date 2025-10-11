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
    icon: <User className="h-4 w-4" />,
    available: true,
  },
  {
    id: "offer-creation",
    title: "Offer Creation",
    description: "Create irresistible offers that convert",
    icon: <PenTool className="h-4 w-4" />,
    available: true,
  },
  {
    id: "offer-review",
    title: "Offer Review",
    description: "Get expert feedback on your offers",
    icon: <CheckCircle className="h-4 w-4" />,
    available: true,
  },
  {
    id: "landing-page",
    title: "Landing Page Copywriter",
    description: "Create high-converting landing page copy",
    icon: <Globe className="h-4 w-4" />,
    available: true,
  },
  {
    id: "vsl-creator",
    title: "VSL Script Creation",
    description: "Create compelling Video Sales Letter scripts",
    icon: <FileText className="h-4 w-4" />,
    available: true,
  },
  {
    id: "cold-email",
    title: "Cold Email Reviewer",
    description: "Get feedback on your cold emails",
    icon: <Mail className="h-4 w-4" />,
    available: true,
  },
  {
    id: "email-marketing",
    title: "Email Marketing Scripts",
    description: "Craft engaging email sequences",
    icon: <Mail className="h-4 w-4" />,
    available: true,
  },
  {
    id: "sales-call",
    title: "Sales Call Reviewer",
    description: "Get expert feedback on sales call transcripts",
    icon: <Phone className="h-4 w-4" />,
    available: true,
  },
  {
    id: "sales-script",
    title: "Sales Script Creation",
    description: "Build winning sales conversation scripts",
    icon: <MessageSquare className="h-4 w-4" />,
    available: true,
  },
];

interface DashboardLayoutProps {
  children?: ReactNode;
  onToolSelect?: (toolId: string) => void;
  currentView?: string;
}

function UserSection() {
  const router = useRouter();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    // Get initial user
    supabase.auth.getUser()
      .then(({ data: { user } }) => {
        setUser(user);
      })
      .catch((err) => {
        console.error("Failed to get user:", err);
        setError("Failed to load user");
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
    setError(null);
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) throw signOutError;
      router.push("/signin");
    } catch (err) {
      console.error("Sign out error:", err);
      setError("Failed to sign out. Please try again.");
      setIsLoading(false);
    }
  };

  const userEmail = user?.email || "Loading...";
  const userInitial = user?.email?.charAt(0).toUpperCase() || "U";

  return (
    <>
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-sm font-medium text-white shadow-md">
          {userInitial}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-white truncate">{userEmail}</p>
          <p className="text-xs text-white/50">Agency Owner</p>
        </div>
      </div>
      {error && (
        <div className="mt-2 rounded-md bg-red-500/10 border border-red-500/20 p-2 text-xs text-red-400">
          {error}
        </div>
      )}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleSignOut}
        disabled={isLoading}
        className="mt-2 w-full justify-start text-white/60 hover:bg-white/10 hover:text-white disabled:opacity-50 transition-all"
      >
        <LogOut className="mr-2 h-4 w-4" />
        {isLoading ? "Signing out..." : "Sign Out"}
      </Button>
    </>
  );
}

function DashboardContent({ children, onToolSelect, currentView = "dashboard" }: DashboardLayoutProps) {
  const handleToolClick = (toolId: string) => {
    if (onToolSelect) {
      onToolSelect(toolId);
    }
  };

  return (
    <>
        <Sidebar collapsible="none" className="h-screen border-r border-white/[0.08] bg-white/[0.04] backdrop-blur-3xl backdrop-saturate-150 shadow-2xl">
          <SidebarHeader className="border-b border-white/[0.08] p-4 shadow-[0_1px_0_0_rgba(255,255,255,0.05)_inset]">
            <div className="flex items-center gap-3">
              <Image 
                src="/logo-aip.png" 
                alt="The AI Partner Logo" 
                width={40} 
                height={40}
                className="rounded-lg"
              />
              <span className="text-xl font-semibold text-white drop-shadow-sm">theaipartner</span>
            </div>
          </SidebarHeader>
          
          <SidebarContent>
            <SidebarMenu>
              <div className="px-3 py-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  Dashboard
                </p>
              </div>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <button 
                    onClick={() => handleToolClick("dashboard")}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200",
                      currentView === "dashboard"
                        ? "bg-white/[0.15] text-white font-medium shadow-lg backdrop-blur-xl ring-1 ring-white/10"
                        : "text-white/70 hover:bg-white/[0.10] hover:text-white hover:shadow-md"
                    )}
                  >
                    <Home className="h-4 w-4" />
                    Dashboard
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
              
              <div className="px-3 py-2 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
                  My Content
                </p>
              </div>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <button 
                    onClick={() => handleToolClick("all-content")}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200",
                      currentView === "all-content"
                        ? "bg-white/[0.15] text-white font-medium shadow-lg backdrop-blur-xl ring-1 ring-white/10"
                        : "text-white/70 hover:bg-white/[0.10] hover:text-white hover:shadow-md"
                    )}
                  >
                    <FileText className="h-4 w-4" />
                    All Content
                  </button>
                </SidebarMenuButton>
              </SidebarMenuItem>
              
              <div className="px-3 py-2 pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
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
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all duration-200",
                        currentView === tool.id
                          ? "bg-white/[0.15] text-white font-medium shadow-lg backdrop-blur-xl ring-1 ring-white/10"
                          : tool.available
                          ? "text-white/70 hover:bg-white/[0.10] hover:text-white hover:shadow-md"
                          : "cursor-not-allowed text-white/30"
                      )}
                    >
                      <span className={cn(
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
          
          <SidebarFooter className="border-t border-white/[0.08] p-4 shadow-[0_-1px_0_0_rgba(255,255,255,0.05)_inset]">
            <UserSection />
          </SidebarFooter>
        </Sidebar>
        
        <SidebarInset>
          <main className="flex-1 overflow-auto bg-[#0A0A0A] transition-opacity duration-200">
          {children || (
            <div className="p-8">
              <div className="mb-8">
                <h1 className="text-4xl font-bold text-white">Welcome to theaipartner</h1>
                <p className="mt-2 text-lg text-white/50">
                  Your complete business toolkit for building and scaling a profitable marketing agency.
                  Create VSL scripts, sales materials, and marketing content with our expert team.
                </p>
              </div>
              
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-white">Business Tools</h2>
                <p className="text-sm text-white/50">Choose a tool to begin</p>
              </div>
              
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool) => (
                  <Card 
                    key={tool.id} 
                    className={cn(
                      "border-white/[0.10] bg-white/[0.05] backdrop-blur-2xl backdrop-saturate-150 transition-all shadow-lg",
                      tool.available
                        ? "cursor-pointer hover:border-white/[0.20] hover:bg-white/[0.08] hover:shadow-2xl hover:scale-[1.02]"
                        : "cursor-not-allowed opacity-60"
                    )}
                    onClick={() => tool.available && handleToolClick(tool.id)}
                  >
                    <CardHeader>
                      <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 backdrop-blur-sm">
                        {tool.icon}
                      </div>
                      <CardTitle className="text-lg text-white">{tool.title}</CardTitle>
                      <CardDescription className="text-white/50">
                        {tool.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button 
                        className={cn(
                          "w-full transition-all",
                          tool.available
                            ? "bg-white/[0.15] text-white hover:bg-white/[0.22] backdrop-blur-xl shadow-md hover:shadow-lg"
                            : "bg-white/[0.05] text-white/30"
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

export function DashboardLayout({ children, onToolSelect, currentView }: DashboardLayoutProps) {
  return (
    <SidebarProvider defaultOpen={true} className="h-screen bg-[#0A0A0A]">
      <DashboardContent onToolSelect={onToolSelect} currentView={currentView}>
        {children}
      </DashboardContent>
    </SidebarProvider>
  );
}
