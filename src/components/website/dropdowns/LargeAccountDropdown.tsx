"use client";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogIn, User } from "lucide-react";
import { SessionProps } from "@/shared/types/AuthTypes";
import SigninLink from "../links/SigninLink";
import SignupLink from "../links/SignupLink";
import LogoutButton from "../buttons/LogoutButton";
import { usePathname } from "next/navigation";
import MyAccountBar from "../sidebars/MyAccountBar";

export default function LargeAccountDropdown({
  session,
}: {
  session: SessionProps;
}) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/entrar" || pathname === "/criar-conta";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {session ? (
          <Button variant="ghost" size="icon" className="hidden md:inline-flex">
            <User className="h-5 w-5" />
          </Button>
        ) : (
          <Button
            variant="ghost"
            disabled={isAuthPage}
            size="icon"
            className={`hidden md:inline-flex disabled:pointer-events-auto disabled:cursor-not-allowed`}
          >
            <LogIn className="h-5 w-5" />
          </Button>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-fit bg-popover">
        {session != null ? (
          <>
            {/* MyAccountLink */}
            <DropdownMenuItem asChild>
              <MyAccountBar session={session} />
            </DropdownMenuItem>
            {/* LogoutButton.tsx */}
            <DropdownMenuItem asChild>
              <LogoutButton />
            </DropdownMenuItem>
          </>
        ) : (
          <>
            {/* SigninButton */}
            <DropdownMenuItem asChild>
              <SigninLink />
            </DropdownMenuItem>
            {/* CreateAccountButton.tsx */}
            <DropdownMenuItem asChild>
              <SignupLink />
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
