"use client";

import { Badge } from "@/components/atoms/chips/badge";
import { Button } from "@/components/atoms/buttons/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/atoms/table";
import { useExperiencesTable } from "@/hooks/ui/use-experiences-table";
import type { ExperiencesTableProps } from "@/interface/molecules/experiences-table";
import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

export const ExperiencesTable = (props: ExperiencesTableProps) => {
  const {
    data: { rows },
    handlers: { handleDelete },
  } = useExperiencesTable(props);

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-neutral-800 hover:bg-neutral-800/50">
          <TableHead className="text-neutral-300">Position</TableHead>
          <TableHead className="text-neutral-300">Company</TableHead>
          <TableHead className="text-neutral-300">Type</TableHead>
          <TableHead className="text-neutral-300">Period</TableHead>
          <TableHead className="text-neutral-300 text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow
            key={row.id}
            className="border-neutral-800 hover:bg-neutral-800/50"
          >
            <TableCell className="font-medium text-white">
              {row.position}
            </TableCell>
            <TableCell className="text-neutral-400">{row.company}</TableCell>
            <TableCell>
              <Badge className="bg-teal-500/20 text-teal-400 border-teal-500/30">
                {row.employmentType}
              </Badge>
            </TableCell>
            <TableCell className="text-neutral-400">{row.period}</TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-2">
                <Link href={row.editHref}>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-neutral-400 hover:text-white"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-400 hover:text-red-300 hover:bg-red-950/30"
                  onClick={() => handleDelete(row.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ExperiencesTable;
