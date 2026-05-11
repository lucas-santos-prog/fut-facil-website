import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import Link from "next/link";

import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  return (
    <Button
      variant={"destructive"}
      className="w-40"
      onClick={async () => {
        authClient.signOut({
          fetchOptions: {
            onSuccess: () => {
              router.push("/entrar");
            },
          },
        });
      }}
    >
      <Link href="/login" className="flex">
        <LogOut className="mr-2 h-4 w-4" />
        Sair
      </Link>
    </Button>
  );
}
