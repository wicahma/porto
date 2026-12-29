"use server";

import { APIBaseResponse } from "@/interface/global/api.interface";
import { apiRequest } from "@/lib/server/api-client";

const BASE_PATH = "/api/projects";

export interface IProjectListResponse {
  projects: any[];
  total: number;
  page: number;
  total_pages: number;
}

export const apiGetProjects = async (
  page = 1,
  limit = 20,
): Promise<APIBaseResponse<IProjectListResponse>> => {
  return apiRequest<IProjectListResponse>({
    method: "GET",
    path: BASE_PATH,
    query: { page, limit },
  });
};

export const apiGetProjectById = async (
  id: string,
): Promise<APIBaseResponse<any>> => {
  return apiRequest<any>({
    method: "GET",
    path: `${BASE_PATH}/${encodeURIComponent(id)}`,
  });
};

export const apiCreateProject = async (
  body: any,
): Promise<APIBaseResponse<any>> => {
  return apiRequest<any>({
    method: "POST",
    path: BASE_PATH,
    json: body,
    withSession: true,
  });
};

export const apiUpdateProject = async (
  id: string,
  body: any,
): Promise<APIBaseResponse<any>> => {
  return apiRequest<any>({
    method: "PUT",
    path: `${BASE_PATH}/${encodeURIComponent(id)}`,
    json: body,
    withSession: true,
  });
};

export const apiDeleteProject = async (
  id: string,
): Promise<APIBaseResponse<null>> => {
  return apiRequest<null>({
    method: "DELETE",
    path: `${BASE_PATH}/${encodeURIComponent(id)}`,
    withSession: true,
  });
};

export const apiGetProjectCount = async (): Promise<
  APIBaseResponse<{ count: number }>
> => {
  return apiRequest<{ count: number }>({
    method: "GET",
    path: `${BASE_PATH}/count`,
  });
};
