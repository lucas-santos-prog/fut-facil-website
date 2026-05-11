      <Pagination className="mt-8">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href={hasPrevPage ? getPageUrl(page - 1) : "#"}
              aria-disabled={!hasPrevPage}
              className={!hasPrevPage ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>

          {/* Renderiza os números das páginas dinamicamente */}
          {pagesToShow.map((p, index) => (
            <PaginationItem key={index}>
              {p === "ellipsis" ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  href={getPageUrl(p as number)}
                  isActive={currentPage === p}
                  className={
                    currentPage === p ? "bg-secondary text-primary" : ""
                  }
                >
                  {p}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}

          {/* Exemplo de Ellipsis (opcional: implementar lógica se tiver muitas páginas) */}
          {totalPages > 5 && <PaginationEllipsis />}

          <PaginationItem>
            <PaginationNext
              href={hasNextPage ? getPageUrl(page + 1) : "#"}
              aria-disabled={!hasNextPage}
              className={!hasNextPage ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
