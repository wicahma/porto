"use client";

import { useRef, useState } from "react";
import type { ChangeEvent } from "react";

export interface FileUploadInput {
  value?: File | string | null;
  onChange: (file: File | null) => void;
  accept?: string;
  maxSize?: number;
  required?: boolean;
}

export function useFileUpload({
  value,
  onChange,
  accept = "image/*,.pdf,.html",
  maxSize = 5,
  required = false,
}: FileUploadInput) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>("");
  const [preview, setPreview] = useState<string>("");

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      onChange(null);
      setPreview("");
      return;
    }

    // Validate file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSize) {
      setError(`File size must be less than ${maxSize}MB`);
      onChange(null);
      return;
    }

    setError("");
    onChange(file);

    // Generate preview for images
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview("");
    }
  };

  const handleRemove = () => {
    onChange(null);
    setPreview("");
    setError("");
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const getFileName = () => {
    if (value instanceof File) {
      return value.name;
    }
    if (typeof value === "string" && value) {
      return value.split("/").pop() || "Existing file";
    }
    return null;
  };

  const fileName = getFileName();
  const fileSizeKb =
    value instanceof File ? (value.size / 1024).toFixed(2) : null;
  const acceptLabel = accept.replaceAll("*", "all");
  const inputRequired = Boolean(required && !value);

  return {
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
  };
}
