"use server";

import { APIBaseResponse } from "@/interface/global/api.interface";
import { apiRequest } from "@/lib/server/api-client";

export const apiUploadFile = async (
  folder: string,
  file: File,
): Promise<APIBaseResponse<{ path: string }>> => {
  const form = new FormData();
  form.append("folder", folder);
  form.append("file", file);
  return apiRequest<{ path: string }>({
    method: "POST",
    path: "/api/storage/upload",
    form,
    withSession: true,
  });
};

export const apiDeleteFiles = async (
  paths: string[],
): Promise<APIBaseResponse<{ message: string }>> => {
  return apiRequest<{ message: string }>({
    method: "DELETE",
    path: "/api/storage",
    json: { paths },
    withSession: true,
  });
};
