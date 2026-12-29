import type { ChangeEvent, FormEvent } from "react";

export interface ProjectFormData {
  title: string;
  description: string;
  problem: string;
  solution: string;
  image: string;
  tags: string[];
  year: string;
  link?: string;
}

export interface ProjectFormFields {
  title: string;
  description: string;
  problem: string;
  solution: string;
  image: string;
  tags: string;
  year: string;
  link: string;
}

export interface ProjectFormHookState {
  isEdit: boolean;
  isLoading: boolean;
  isSubmitting: boolean;
  submitLabel: string;
  imageFieldValue: File | string;
  isImageRequired: boolean;
}

export interface ProjectFormHookHandlers {
  handleSubmit: (e: FormEvent) => Promise<void>;
  handleTitleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleDescriptionChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleProblemChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleSolutionChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleImageChange: (file: File | null) => void;
  handleTagsChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleYearChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleLinkChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export interface ProjectFormHook {
  data: ProjectFormFields;
  state: ProjectFormHookState;
  handlers: ProjectFormHookHandlers;
}
