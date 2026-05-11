import { Plus } from "lucide-react";
import Link from "next/link";

export default function SignupLink() {
  return (
    <Link href="/criar-conta" className="flex items-center p-2">
      <Plus className="mr-2 h-4 w-4" />
      Criar conta
    </Link>
  );
}
