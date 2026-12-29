"use client";

import { Button } from "@/components/atoms/buttons/button";
import { usePagination } from "@/hooks/ui/use-pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

/**
 * Prev/next pager for admin lists. Renders nothing when there is
 * a single page, so callers can drop it in unconditionally.
 */
export const Pagination = ({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  const { visible, canPrev, canNext, handlePrev, handleNext } = usePagination(
    page,
    totalPages,
    onPageChange,
  );

  if (!visible) return null;

  return (
    <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
      <p className="text-sm text-neutral-400">
        Page {page} of {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          className="border-neutral-700 text-neutral-300"
          disabled={!canPrev}
          onClick={handlePrev}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="border-neutral-700 text-neutral-300"
          disabled={!canNext}
          onClick={handleNext}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};
