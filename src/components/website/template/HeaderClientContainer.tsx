"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navItems } from "@/shared/constants/NavItems";
import SigninLink from "../links/SigninLink";
import MyAccountLink from "../links/MyAccountLink";
import LargeAccountDropdown from "../dropdowns/LargeAccountDropdown";
import { SessionProps } from "@/shared/types/AuthTypes";

// LogoComponent.tsx

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <img
        src={"/assets/futfacil-logo.png"}
        alt="Fut Fácil"
        className="h-9 w-auto"
      />
    </Link>
  );
}

// LargeNavigationBar.tsx

function LargeNavigationBar({
  isActive,
}: {
  isActive: (path: string) => boolean;
}) {
  return (
    <div className="hidden md:flex items-center gap-1">
      {navItems.map(({ to, label, icon: Icon }) => (
        <Button
          key={to}
          variant={isActive(to) ? "secondary" : "ghost"}
          size="sm"
          asChild
        >
          <Link href={to}>
            <Icon className="mr-2 h-4 w-4" />
            {label}
          </Link>
        </Button>
      ))}
    </div>
  );
}

/* MobileNavigationList.tsx */

function MobileNavigationList() {
  return (
    <>
      {navItems.map(({ to, label, icon: Icon }) => (
        <DropdownMenuItem key={to} asChild>
          <Link href={to}>
            <Icon className="mr-2 h-4 w-4" />
            {label}
          </Link>
        </DropdownMenuItem>
      ))}
    </>
  );
}

/** REUSABLE LINKS */

/** REUSABLE BUTTONS */

// SignInButton.tsx

function SignInButton() {
  return (
    <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
      <Link href="/entrar">Entrar</Link>
    </Button>
  );
}

// LogoutButton.tsx

function LogoutButton() {
  return <Button variant={"destructive"}>Sair</Button>;
}

// SignUpButton.tsx

function SignUpButton() {
  return (
    <Button size="sm" className="hidden sm:inline-flex" asChild>
      <Link href="/criar-conta">Criar conta</Link>
    </Button>
  );
}

// MobileButtonNavigation.tsx

function MobileButtonNavigation() {
  return (
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon" className="md:hidden">
        <Menu className="h-5 w-5" />
      </Button>
    </DropdownMenuTrigger>
  );
}

export default function HeaderClienContainer({
  session,
}: {
  session: SessionProps;
}) {
  const pathname = usePathname();
  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);
  return (
    <nav className="px-4 lg:px-12 fixed w-full top-0 z-50 border-b bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto">
        <div className="flex h-16 items-center justify-between">
          <Logo />

          <LargeNavigationBar isActive={isActive} />

          <div className="flex items-center gap-2">
            {/* MobileNavigationDropDownMenu.tsx */}
            <DropdownMenu>
              <MobileButtonNavigation />

              <DropdownMenuContent align="end" className="w-52 bg-popover">
                <MobileNavigationList />

                <DropdownMenuSeparator />

                <DropdownMenuItem asChild>
                  <MyAccountLink />
                </DropdownMenuItem>

                <DropdownMenuItem asChild>
                  <SigninLink />
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* LargeAccountDropdown */}
            <LargeAccountDropdown session={session} />
          </div>
        </div>
      </div>
    </nav>
  );
}
