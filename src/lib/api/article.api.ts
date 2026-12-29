"use server";

import { APIBaseResponse } from "@/interface/global/api.interface";
import { apiRequest } from "@/lib/server/api-client";

const BASE_PATH = "/api/articles";

export interface IArticleListResponse {
  articles: any[];
  total: number;
  page: number;
  total_pages: number;
}

export const apiGetArticles = async (
  page = 1,
  limit = 20,
  search = "",
  category = "",
): Promise<APIBaseResponse<IArticleListResponse>> => {
  const query: Record<string, string | number> = { page, limit };
  if (search) query.search = search;
  if (category && category !== "All") query.category = category;
  return apiRequest<IArticleListResponse>({
    method: "GET",
    path: BASE_PATH,
    query,
  });
};

export const apiGetArticleCategories = async (): Promise<
  APIBaseResponse<string[]>
> => {
  return apiRequest<string[]>({
    method: "GET",
    path: `${BASE_PATH}/categories`,
  });
};

export const apiGetArticleById = async (
  id: string,
): Promise<APIBaseResponse<any>> => {
  return apiRequest<any>({
    method: "GET",
    path: `${BASE_PATH}/${encodeURIComponent(id)}`,
  });
};

export const apiGetArticleBySlug = async (
  slug: string,
): Promise<APIBaseResponse<any>> => {
  return apiRequest<any>({
    method: "GET",
    path: `${BASE_PATH}/slug/${encodeURIComponent(slug)}`,
  });
};

export const apiGetRelatedArticles = async (
  id: string,
  category: string,
  limit = 5,
): Promise<APIBaseResponse<any[]>> => {
  return apiRequest<any[]>({
    method: "GET",
    path: `${BASE_PATH}/related/${encodeURIComponent(id)}`,
    query: { limit, category },
  });
};

export const apiCreateArticle = async (
  body: any,
): Promise<APIBaseResponse<any>> => {
  return apiRequest<any>({
    method: "POST",
    path: BASE_PATH,
    json: body,
    withSession: true,
  });
};

export const apiUpdateArticle = async (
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

export const apiDeleteArticle = async (
  id: string,
): Promise<APIBaseResponse<null>> => {
  return apiRequest<null>({
    method: "DELETE",
    path: `${BASE_PATH}/${encodeURIComponent(id)}`,
    withSession: true,
  });
};

export const apiGetArticleCount = async (): Promise<
  APIBaseResponse<{ count: number }>
> => {
  return apiRequest<{ count: number }>({
    method: "GET",
    path: `${BASE_PATH}/count`,
  });
};
