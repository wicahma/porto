import {
  useCreateProject,
  useProject,
  useUpdateProject,
} from "@/hooks/queries/project.wrapper";
import {
  ProjectFormData,
  ProjectFormHook,
} from "@/interface/pages/project-form.interface";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { apiUploadFile, apiDeleteFiles } from "@/lib/api/storage.api";
import { collectStorageKeys } from "@/utils/helper/storage";

export const useProjectFormPage = (): ProjectFormHook => {
  const router = useRouter();
  const params = useParams();
  const isEdit = params?.id && params.id !== "new";
  const projectId = isEdit ? (params.id as string) : null;

  const { data: existingProject, isLoading } = useProject(
    projectId || "",
  ) as any;
  const createProject = useCreateProject();
  const updateProject = useUpdateProject();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [image, setImage] = useState("");
  const [tags, setTags] = useState("");
  const [year, setYear] = useState("");
  const [link, setLink] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (existingProject) {
      setTitle(existingProject.title);
      setDescription(existingProject.description);
      setProblem(existingProject.problem || "");
      setSolution(existingProject.solution || "");
      setImage(existingProject.image);
      setTags(existingProject?.tags?.join(", ") || "");
      setYear(existingProject.year);
      setLink(existingProject.link || "");
    }
  }, [existingProject]);

  const validateForm = (): boolean => {
    if (!title.trim()) {
      toast.error("Title is required");
      return false;
    }
    if (!description.trim()) {
      toast.error("Description is required");
      return false;
    }
    if (!year.trim()) {
      toast.error("Year is required");
      return false;
    }
    if (!image.trim() && !imageFile) {
      toast.error("Project image is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsUploading(true);

    try {
      const projectData: ProjectFormData = {
        title,
        description,
        problem,
        solution,
        image, // Temporary, will be updated after upload
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        year,
        link: link || undefined,
      };

      let savedProjectId = projectId;
      const previousKeys = isEdit
        ? collectStorageKeys(existingProject?.image)
        : [];

      if (isEdit && projectId) {
        await updateProject.mutateAsync({ id: projectId, ...projectData });
      } else {
        const result = (await createProject.mutateAsync(projectData)) as any;
        savedProjectId = result?.data?.id || null;
      }

      // After successful database save, upload image if any
      let updatedImagePath = image;

      if (imageFile && savedProjectId) {
        toast.loading("Uploading image...");
        const uploadResult = await apiUploadFile("images", imageFile);

        if (uploadResult.data?.path) {
          updatedImagePath = uploadResult.data.path;
        } else {
          toast.error("Failed to upload image");
        }
      }

      // Update project with file path if file was uploaded
      if (imageFile && savedProjectId && updatedImagePath !== image) {
        await updateProject.mutateAsync({
          id: savedProjectId,
          ...projectData,
          image: updatedImagePath,
        });
      }

      // Replaced image is now unreferenced: remove it so files don't pile up.
      const stale = previousKeys.filter((key) => key !== updatedImagePath);
      if (stale.length) await apiDeleteFiles(stale).catch(() => {});

      toast.dismiss();
      toast.success(
        isEdit
          ? "Project updated successfully!"
          : "Project created successfully!",
      );
      router.push("/admin/projects");
    } catch (error) {
      console.error("Failed to save project:", error);
      toast.dismiss();
      toast.error("Failed to save project");
    } finally {
      setIsUploading(false);
    }
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };
  const handleDescriptionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>,
  ) => {
    setDescription(e.target.value);
  };
  const handleProblemChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setProblem(e.target.value);
  };
  const handleSolutionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSolution(e.target.value);
  };
  const handleImageChange = (file: File | null) => {
    setImageFile(file);
  };
  const handleTagsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTags(e.target.value);
  };
  const handleYearChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setYear(e.target.value);
  };
  const handleLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLink(e.target.value);
  };

  const isSubmitting =
    createProject.isPending || updateProject.isPending || isUploading;
  const submitLabel = isSubmitting
    ? isUploading
      ? "Uploading..."
      : "Saving..."
    : isEdit
      ? "Update Project"
      : "Create Project";

  return {
    data: {
      title,
      description,
      problem,
      solution,
      image,
      tags,
      year,
      link,
    },
    state: {
      isEdit: Boolean(isEdit),
      isLoading,
      isSubmitting,
      submitLabel,
      imageFieldValue: imageFile || image,
      isImageRequired: !image,
    },
    handlers: {
      handleSubmit,
      handleTitleChange,
      handleDescriptionChange,
      handleProblemChange,
      handleSolutionChange,
      handleImageChange,
      handleTagsChange,
      handleYearChange,
      handleLinkChange,
    },
  };
};
