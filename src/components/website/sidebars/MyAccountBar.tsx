import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { SessionProps } from "@/shared/types/AuthTypes";
import { User } from "lucide-react";
import Image from "next/image";

interface IUser {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  email: string;
  emailVerified: boolean;
  name: string;
  image?: string | null | undefined;
  phone?: string | null | undefined;
  age?: number;
  bannerImage?: string | null | undefined;
}
const MyAccountInfomationsCard = ({ user }: { user: IUser }) => (
  <Card>
    <CardHeader>
      <h3 className="text-lg font-semibold">Informações</h3>
    </CardHeader>
    <CardContent>
      <ul className="space-y-4">
        <li>
          <span className="font-bold">Nome: </span>
          {user.name}
        </li>
        <li>
          <span className="font-bold">Telefone: </span>
          {user.phone}
        </li>
        <li>
          <span className="font-bold">Idade: </span>
          {user.age}
        </li>
      </ul>
    </CardContent>
  </Card>
);

export default function MyAccountBar({ session }: { session: SessionProps }) {
  if (!session) return <div>informações não coletadas</div>;
  const user = session?.user;
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant={"ghost"} className="w-40 flex">
          <User className="mr-2 h-4 w-4" />
          Minha conta
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Minha conta</SheetTitle>
        </SheetHeader>

        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          {/* banner image */}
          <div className="aspect-video flex items-center h-40 pl-4 w-full relative">
            <Image
              fill
              alt=""
              src={`${session?.user.bannerImage}`}
              className="object-center object-cover rounded-sm"
            />
            <div className="relative h-24 w-24 rounded-full border-4 border-primary">
              <Image
                fill
                alt=""
                src={`${session?.user.image}`}
                className="object-center object-cover rounded-full"
              />
            </div>
          </div>
          <MyAccountInfomationsCard user={user} />
        </div>
        <SheetFooter>
          <Button type="submit">Save changes</Button>
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
