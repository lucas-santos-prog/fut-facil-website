import { User } from "lucide-react";
import Link from "next/link";

export default function MyAccountLink() {
  return (
    <Link href="/conta" className="flex">
      <User className="mr-2 h-4 w-4" />
      Minha conta
    </Link>
  );
}
