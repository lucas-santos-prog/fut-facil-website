import { LogInIcon } from "lucide-react";
import Link from "next/link";

export default function SigninLink() {
  return (
    <Link href="/entrar" className="flex items-center p-2">
      <LogInIcon className="mr-2 h-4 w-4" />
      Entrar
    </Link>
  );
}
