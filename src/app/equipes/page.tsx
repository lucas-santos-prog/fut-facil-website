import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import TeamCard from "@/components/website/cards/TeamCard";

import { Filter } from "lucide-react";
import PaginationGrids from "@/components/website/template/PaginationGrids";

// INTERFACES
interface TeamsPagination {
  page: number;
  limit: number;
  totalCount: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}
interface Player {
  id: string;
  pseudoName: string;
  number: number;
  position: string;
  userId: string;
  teamId: string;
}
interface DataResponse {
  id: string;
  name: string;
  community: string | null;
  city: string | null;
  image: string | null;
  category: string | null;
  players: Player[];
}
interface dataResponse {
  data: DataResponse[];
  pagination: TeamsPagination;
}

// UTILS

export default async function TeamsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParams } = await searchParams;

  const currentPage = Number(pageParams) || 1;

  const request = await fetch(
    `http://localhost:3000/api/teams?limit=6&page=${currentPage}`,
  );

  const response: dataResponse = await request.json();
  const { pagination, data } = response;
  const { hasNextPage, hasPrevPage, page, totalPages } = pagination;

  return (
    <section className="min-h-screen px-4 lg:px-12 lg:py-16 bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2 text-3xl font-bold">Equipes</h1>
          <p className="text-muted-foreground">
            Encontre equipes e desafie adversários
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <input
              type="search"
              className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input placeholder="Buscar equipes..." className="pl-10" />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filtros
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {data.map((team: any) => (
            <TeamCard key={team.id} {...team} />
          ))}
        </div>
      </div>

      <PaginationGrids
        page={page}
        totalPages={totalPages}
        hasNextPage={hasNextPage}
        hasPrevPage={hasPrevPage}
        currentPage={currentPage}
      />
    </section>
  );
}
