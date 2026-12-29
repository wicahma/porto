"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { ACCEPTED_LOGO_TYPES, MAX_LOGO_BYTES } from "@/constants/experience";
import { isLogoSource } from "@/utils/helper/experience-logo";
import type { ExperienceLogoFieldProps } from "@/interface/molecules/experience-logo-field";

export function useExperienceLogoField({
  company,
  value,
  onChange,
}: ExperienceLogoFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isReading, setIsReading] = useState(false);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;

    if (!ACCEPTED_LOGO_TYPES.includes(file.type)) {
      toast.error("Logo must be an SVG, PNG, JPEG, or WebP image");
      return;
    }

    if (file.size > MAX_LOGO_BYTES) {
      toast.error("Logo must be 64 KB or smaller");
      return;
    }

    setIsReading(true);
    try {
      const { promise: read, resolve, reject } =
        Promise.withResolvers<string>();
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result ?? ""));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
      const dataUri = await read;

      if (!isLogoSource(dataUri)) {
        toast.error("Could not read that file as an image");
        return;
      }

      onChange(dataUri);
    } catch {
      toast.error("Could not read that file as an image");
    } finally {
      setIsReading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    void handleFile(event.target.files?.[0]);
  };

  const handleRemove = () => {
    onChange("");
  };

  const handleUrlChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  const previewSrc = isLogoSource(value) ? value : null;
  const companyInitial = (company || "?").charAt(0).toUpperCase();
  const inputValue =
    isLogoSource(value) && value.startsWith("data:") ? "" : value;
  const buttonLabel = isReading
    ? "Reading..."
    : value
      ? "Replace logo"
      : "Upload logo";
  const canRemove = Boolean(value);

  return {
    state: {
      fileInputRef,
      isReading,
      previewSrc,
      companyInitial,
      inputValue,
      buttonLabel,
      canRemove,
    },
    handlers: {
      openFilePicker,
      handleFileChange,
      handleRemove,
      handleUrlChange,
    },
  };
}
