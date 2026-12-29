"use client";

import { Button } from "@/components/atoms/buttons/button";
import { Input } from "@/components/atoms/inputs/input";
import { Label } from "@/components/atoms/inputs/label";
import { SmartImage } from "@/components/atoms/images/ImageWithFallback";
import { ACCEPTED_LOGO_TYPES_ACCEPT } from "@/constants/experience";
import { useExperienceLogoField } from "@/hooks/ui/use-experience-logo-field";
import type { ExperienceLogoFieldProps } from "@/interface/molecules/experience-logo-field";
import { ImagePlus, Trash2 } from "lucide-react";

export const ExperienceLogoField = ({
  company,
  value,
  onChange,
}: ExperienceLogoFieldProps) => {
  const {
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
  } = useExperienceLogoField({ company, value, onChange });

  return (
    <div className="space-y-2">
      <Label className="text-neutral-200">Company Logo</Label>

      <div className="flex items-start gap-4">
        {previewSrc ? (
          <SmartImage
            src={previewSrc}
            alt={`${company || "Company"} logo`}
            className="h-16 w-16 shrink-0 rounded-xl object-contain"
          />
        ) : (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-neutral-800 text-lg font-black text-teal-400">
            {companyInitial}
          </div>
        )}

        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={openFilePicker}
              disabled={isReading}
              className="border-neutral-700 text-neutral-200 hover:bg-neutral-800"
            >
              <ImagePlus className="mr-2 h-4 w-4" />
              {buttonLabel}
            </Button>

            {canRemove && (
              <Button
                type="button"
                variant="ghost"
                onClick={handleRemove}
                className="text-red-400 hover:bg-red-950/30 hover:text-red-300"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Remove
              </Button>
            )}
          </div>

          <Input
            value={inputValue}
            onChange={handleUrlChange}
            className="bg-neutral-800 border-neutral-700 text-white"
            placeholder="or paste an https:// image URL"
          />

          <p className="text-xs text-neutral-500">
            Stored with the company record. SVG, PNG, JPEG or WebP, max 64 KB.
          </p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_LOGO_TYPES_ACCEPT}
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default ExperienceLogoField;
