"use client";

import { AssistantRuntimeProvider } from "@assistant-ui/react";
import {
  useChatRuntime,
  AssistantChatTransport,
} from "@assistant-ui/react-ai-sdk";
import { Thread } from "@/components/assistant-ui/thread";
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar";
 
 
import { BackgroundCircles } from "@/components/ui/background-circles";
import { AltSidebar, AltSidebarBody, AltSidebarLink } from "@/components/ui/alt-sidebar";
import { LayoutDashboard } from "lucide-react";
import { useState } from "react";
 
const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    {...props}
  >
    <path
      fill="currentColor"
      d="M20.317 4.369A19.791 19.791 0 0 0 16.558 3c-.2.353-.429.83-.588 1.205-1.709-.253-3.39-.253-5.042 0-.16-.375-.387-.852-.589-1.205A19.736 19.736 0 0 0 5.58 4.37C2.724 8.553 2.02 12.62 2.277 16.635a19.93 19.93 0 0 0 5.993 3.024c.48-.66.908-1.363 1.273-2.105a12.85 12.85 0 0 1-2.01-.77c.169-.126.335-.258.496-.395 3.892 1.83 8.108 1.83 11.963 0 .162.137.328.27.497.395-.64.297-1.314.546-2.012.77.365.742.792 1.445 1.273 2.105a19.93 19.93 0 0 0 5.993-3.024c.252-3.88-.44-7.926-3.424-12.266ZM9.725 14.68c-1.035 0-1.88-.95-1.88-2.118 0-1.168.83-2.126 1.88-2.126s1.896.958 1.88 2.126c0 1.168-.83 2.118-1.88 2.118Zm4.56 0c-1.035 0-1.88-.95-1.88-2.118 0-1.168.83-2.126 1.88-2.126 1.05 0 1.896.958 1.88 2.126 0 1.168-.83 2.118-1.88 2.118Z"
    />
  </svg>
);
 

export const Assistant = () => {
  const runtime = useChatRuntime({
    transport: new AssistantChatTransport({
      api: "/api/chat",
    }),
  });
  const [altOpen, setAltOpen] = useState(false);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <SidebarProvider>
        <div className="flex h-dvh w-full pr-0.5">
          <AltSidebar open={altOpen} setOpen={setAltOpen}>
            <AltSidebarBody className="justify-between gap-10">
              <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
                <div className="px-2 py-1">
                  <DiscordIcon className="h-[22px] w-[22px] text-white" />
                </div>
                <div className="mt-2 flex flex-col gap-1.5">
                  <AltSidebarLink
                    link={{ label: "New Chat", href: "?reset=1", icon: <LayoutDashboard className="h-4 w-4" /> }}
                    href="?reset=1"
                    onClick={(e) => {
                      e.preventDefault();
                      if (typeof window !== "undefined") {
                        const url = new URL(window.location.href);
                        url.searchParams.set("reset", "1");
                        window.location.href = url.toString();
                      }
                    }}
                  />
                </div>
              </div>
            </AltSidebarBody>
          </AltSidebar>
          <SidebarInset>
            <div className="relative flex h-full w-full flex-col">
              <div className="pointer-events-none absolute inset-0 z-0 opacity-60 md:opacity-100">
                <BackgroundCircles variant="senary" />
              </div>
              <header className="sticky top-0 z-10 flex h-14 md:h-16 shrink-0 items-center gap-2 border-b border-border/60 bg-background/85 px-3 md:px-4 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
                <div className="text-base md:text-sm font-medium text-foreground/80 md:text-base">
                  Instant Answers • Private & Fast
                </div>
                <div className="flex-1" />
              </header>
              <div className="relative z-0 flex-1 overflow-auto">
                <Thread />
              </div>
            </div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </AssistantRuntimeProvider>
  );
};
