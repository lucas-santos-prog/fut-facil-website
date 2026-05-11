export function getPagesToShow(currentPage: number, totalPages: number) {
  const pages: (number | string)[] = [];
  const neighbors = 1; // Quantos números mostrar ao lado da página atual

  for (let i = 1; i <= totalPages; i++) {
    // Sempre mostrar primeira, última e vizinhas da atual
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - neighbors && i <= currentPage + neighbors)
    ) {
      pages.push(i);
    } else if (
      (i === currentPage - neighbors - 1 && i > 1) ||
      (i === currentPage + neighbors + 1 && i < totalPages)
    ) {
      // Adiciona a marcação de onde entrará o Ellipsis
      pages.push("ellipsis");
    }
  }

  // Remove duplicatas de ellipsis seguidos
  return pages.filter(
    (item, index, arr) => item !== "ellipsis" || arr[index - 1] !== "ellipsis",
  );
}
