"use client";

export function usePagination(
  page: number,
  totalPages: number,
  onPageChange: (page: number) => void,
) {
  const visible = totalPages > 1;
  const canPrev = page > 1;
  const canNext = page < totalPages;
  const handlePrev = () => {
    onPageChange(page - 1);
  };
  const handleNext = () => {
    onPageChange(page + 1);
  };

  return { visible, canPrev, canNext, handlePrev, handleNext };
}
