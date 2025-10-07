"use client";

import { cn } from "@/lib/utils";
import Link, { LinkProps } from "next/link";
import React, { useState, createContext, useContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

interface Links {
  label: string;
  href: string;
  icon: React.JSX.Element | React.ReactNode;
}

interface SidebarContextProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  animate: boolean;
}

const SidebarContext = createContext<SidebarContextProps | undefined>(
  undefined,
);

export const useAltSidebar = () => {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useAltSidebar must be used within a SidebarProvider");
  }
  return context;
};

export const AltSidebarProvider = ({
  children,
  open: openProp,
  setOpen: setOpenProp,
  animate = true,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  const [openState, setOpenState] = useState(false);

  const open = openProp !== undefined ? openProp : openState;
  const setOpen = setOpenProp !== undefined ? setOpenProp : setOpenState;

  return (
    <SidebarContext.Provider value={{ open, setOpen, animate }}>
      {children}
    </SidebarContext.Provider>
  );
};

export const AltSidebar = ({
  children,
  open,
  setOpen,
  animate,
}: {
  children: React.ReactNode;
  open?: boolean;
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  animate?: boolean;
}) => {
  return (
    <AltSidebarProvider open={open} setOpen={setOpen} animate={animate}>
      {children}
    </AltSidebarProvider>
  );
};

export const AltSidebarBody = (props: React.ComponentProps<typeof motion.div>) => {
  return (
    <>
      <AltDesktopSidebar {...props} />
      <AltMobileSidebar {...(props as React.ComponentProps<"div">)} />
    </>
  );
};

export const AltDesktopSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<typeof motion.div>) => {
  const { open, setOpen, animate } = useAltSidebar();
  return (
    <motion.div
      className={cn(
        "hidden h-dvh w-[300px] flex-shrink-0 bg-neutral-100/80 backdrop-blur md:bg-neutral-100 px-3 md:px-4 py-3 md:py-4 dark:bg-neutral-800/70 md:dark:bg-neutral-800 md:flex md:flex-col",
        className,
      )}
      animate={{
        width: animate
          ? (open
              ? "clamp(260px, 24vw, 380px)"
              : "clamp(64px, 8vw, 80px)")
          : "clamp(260px, 24vw, 380px)",
      }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const AltMobileSidebar = ({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) => {
  const { open, setOpen } = useAltSidebar();
  return (
    <>
      <div
        className={cn(
          "flex h-12 w-full flex-row items-center justify-between bg-neutral-100/80 px-3 py-2 backdrop-blur dark:bg-neutral-800/70 md:hidden",
        )}
      {...props}
      >
        <div className="z-20 flex w-full justify-end">
          <Menu
            className="cursor-pointer text-neutral-800 dark:text-neutral-200 size-6"
            onClick={() => setOpen(!open)}
          />
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "-100%", opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={cn(
                "fixed inset-0 z-[100] flex h-full w-full flex-col justify-between bg-white p-10 dark:bg-neutral-900",
                className,
              )}
            >
              <div
                className="absolute right-10 top-10 z-50 cursor-pointer text-neutral-800 dark:text-neutral-200"
                onClick={() => setOpen(!open)}
              >
                <X />
              </div>
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export const AltSidebarLink = ({
  link,
  className,
  href,
  ...props
}: {
  link: Links;
  className?: string;
} & LinkProps) => {
  const { open, animate } = useAltSidebar();
  const finalHref = href ?? link.href;
  return (
    <Link
      href={finalHref}
      className={cn(
        "group/sidebar flex items-center justify-start gap-3 py-3 px-2",
        className,
      )}
      {...props}
    >
      {link.icon}
      <motion.span
        animate={{
          display: animate ? (open ? "inline-block" : "none") : "inline-block",
          opacity: animate ? (open ? 1 : 0) : 1,
        }}
        className="inline-block whitespace-pre !m-0 !p-0 text-lg font-medium text-neutral-700 transition duration-150 group-hover/sidebar:translate-x-1 dark:text-neutral-200"
      >
        {link.label}
      </motion.span>
    </Link>
  );
};


