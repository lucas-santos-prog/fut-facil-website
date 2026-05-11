import { NextRequest, NextResponse } from "next/server";
import { db } from "@/index";
import { player, team } from "@/db/schema";
import { asc, count } from "drizzle-orm";

export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 50;

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // 1. Pegar e validar parâmetros da URL
    const page = Math.max(1, Number(searchParams.get("page")) || DEFAULT_PAGE);
    let limit = Number(searchParams.get("limit")) || DEFAULT_LIMIT;
    if (limit > MAX_LIMIT) limit = MAX_LIMIT;

    const offset = (page - 1) * limit;

    // 2. Buscar dados e o total de registros (para o front saber quantas páginas existem)
    const [teams, totalResult] = await Promise.all([
      db.query.team.findMany({
        limit: limit,
        offset: offset,
        orderBy: (team, { asc }) => [asc(team.name)],
        with: {
          players: true,
        },
      }),
      db.select({ value: count() }).from(team),
    ]);

    const totalCount = totalResult[0].value;
    const totalPages = Math.ceil(totalCount / limit);

    return NextResponse.json({
      data: teams,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao buscar times" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {}
