import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { MapPin, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface TeamCardProps {
  id: string;
  name: string;
  community: string;
  city: string;
  players: Player[];
  image: string;
  category: string;
}

interface Player {
  id: string;
  pseudoName: string;
  number: number;
  position: string;
  userId: string;
  teamId: string;
}

export default function TeamCard({
  id,
  name,
  community,
  city,
  players,
  image,
  category,
}: TeamCardProps) {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-lg p-0">
      <CardHeader className="relative w-full h-full aspect-video overflow-hidden">
        <Image fill src={`${image}`} alt={name} className="object-cover" />
      </CardHeader>
      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="text-lg font-bold uppercase">{name}</h3>
          <p className="text-xs text-muted-foreground">{category}</p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center capitalize gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {community} - {city}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {players.length} jogadores
          </span>
        </div>
        <Button className="w-full" asChild>
          <Link href={`/equipes/${id}`}>Ver Equipe</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
