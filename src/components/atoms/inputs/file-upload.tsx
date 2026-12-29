"use client";

import React from "react";
import { Upload, X, File as FileIcon } from "lucide-react";
import { SmartImage } from "@/components/atoms/images/ImageWithFallback";
import { Button } from "../buttons/button";
import { Label } from "./label";
import { useFileUpload } from "@/hooks/ui/use-file-upload";

export interface FileUploadProps {
  id: string;
  label: string;
  value?: File | string | null;
  onChange: (file: File | null) => void;
  accept?: string;
  maxSize?: number; // in MB
  required?: boolean;
  className?: string;
  description?: string;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  id,
  label,
  value,
  onChange,
  accept = "image/*,.pdf,.html",
  maxSize = 5, // 5MB default
  required = false,
  className = "",
  description,
}) => {
  const {
    inputRef,
    error,
    preview,
    fileName,
    fileSizeKb,
    acceptLabel,
    inputRequired,
    handleFileChange,
    handleRemove,
    handleClick,
  } = useFileUpload({ value, onChange, accept, maxSize, required });

  return (
    <div className={`space-y-2 ${className}`}>
      <Label htmlFor={id} className="text-neutral-200">
        {label} {required && "*"}
      </Label>
      {description && <p className="text-xs text-neutral-500">{description}</p>}

      <div className="space-y-2">
        {/* Hidden file input */}
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
          required={inputRequired}
        />

        {/* Upload button or file display */}
        {fileName ? (
          <div className="flex items-center gap-2 p-3 bg-neutral-800 border border-neutral-700 rounded-md">
            {preview ? (
              <SmartImage
                src={preview}
                alt="Preview"
                className="h-12 w-12 object-cover rounded"
              />
            ) : (
              <FileIcon className="h-5 w-5 text-neutral-400" />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white truncate">{fileName}</p>
              {fileSizeKb && (
                <p className="text-xs text-neutral-500">{fileSizeKb} KB</p>
              )}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={handleRemove}
              className="text-neutral-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="outline"
            onClick={handleClick}
            className="w-full border-neutral-700 text-neutral-300 hover:bg-neutral-800"
          >
            <Upload className="mr-2 h-4 w-4" />
            Choose File
          </Button>
        )}

        {/* Error message */}
        {error && <p className="text-xs text-red-500">{error}</p>}

        {/* File type and size info */}
        <p className="text-xs text-neutral-500">
          Accepted: {acceptLabel} • Max size: {maxSize}MB
        </p>
      </div>
    </div>
  );
};
