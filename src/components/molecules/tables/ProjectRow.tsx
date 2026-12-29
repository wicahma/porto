"use client";

import { Badge } from "@/components/atoms/chips/badge";
import { Button } from "@/components/atoms/buttons/button";
import { TableCell, TableRow } from "@/components/atoms/table";
import { useProjectRow } from "@/hooks/ui/use-project-row";
import type { ProjectRowProps } from "@/interface/molecules/project-row";
import Link from "next/link";
import { Pencil, Trash2, ExternalLink } from "lucide-react";
import { RenderIf } from "@/utils/helper/render-if";
import React from "react";

export const ProjectRow: React.FC<ProjectRowProps> = ({
  project,
  onDelete,
}) => {
  const {
    data: { tagsText, extraTagsText, hasLink, editHref },
    handlers: { handleDelete },
  } = useProjectRow({ project, onDelete });

  return (
    <TableRow className="border-neutral-800 hover:bg-neutral-800/50">
      <TableCell className="font-medium text-white">{project.title}</TableCell>
      <TableCell>
        <Badge className="bg-purple-500/20 text-purple-400 border-purple-500/30">
          {project.year}
        </Badge>
      </TableCell>
      <TableCell className="text-neutral-400">
        <RenderIf condition={tagsText.length > 0}>
          <>
            {tagsText}
            <RenderIf condition={extraTagsText.length > 0}>
              {extraTagsText}
            </RenderIf>
          </>
        </RenderIf>
      </TableCell>
      <TableCell>
        <RenderIf condition={hasLink}>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 flex items-center gap-1"
          >
            <ExternalLink className="h-3 w-3" />
          </a>
        </RenderIf>
        <RenderIf condition={!hasLink}>
          <span className="text-neutral-600">-</span>
        </RenderIf>
      </TableCell>
      <TableCell className="text-right">
        <div className="flex items-center justify-end gap-2">
          <Link href={editHref}>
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
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </TableCell>
    </TableRow>
  );
};

export default ProjectRow;
