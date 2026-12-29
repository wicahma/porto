"use server";

import { APIBaseResponse } from "@/interface/global/api.interface";
import { apiRequest } from "@/lib/server/api-client";

const BASE_PATH = "/api/experiences";

export interface IExperienceListResponse {
  experiences: any[];
  total: number;
  page: number;
  total_pages: number;
}

export const apiGetExperiences = async (
  page = 1,
  limit = 50,
): Promise<APIBaseResponse<IExperienceListResponse>> => {
  return apiRequest<IExperienceListResponse>({
    method: "GET",
    path: BASE_PATH,
    query: { page, limit },
  });
};

export const apiGetExperienceById = async (
  id: string,
): Promise<APIBaseResponse<any>> => {
  return apiRequest<any>({
    method: "GET",
    path: `${BASE_PATH}/${encodeURIComponent(id)}`,
  });
};

export const apiCreateExperience = async (
  body: any,
): Promise<APIBaseResponse<any>> => {
  return apiRequest<any>({
    method: "POST",
    path: BASE_PATH,
    json: body,
    withSession: true,
  });
};

export const apiUpdateExperience = async (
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

export const apiDeleteExperience = async (
  id: string,
): Promise<APIBaseResponse<null>> => {
  return apiRequest<null>({
    method: "DELETE",
    path: `${BASE_PATH}/${encodeURIComponent(id)}`,
    withSession: true,
  });
};

export const apiGetExperienceCount = async (): Promise<
  APIBaseResponse<{ count: number }>
> => {
  return apiRequest<{ count: number }>({
    method: "GET",
    path: `${BASE_PATH}/count`,
  });
};
