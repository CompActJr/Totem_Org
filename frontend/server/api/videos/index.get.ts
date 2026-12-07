// http://localhost:9000/api/videos

import type { Video } from "~~/shared/types/videos";

export default defineEventHandler(async (event, ) => {
  const config = useRuntimeConfig()
  const baseURL = String(config.apiBaseInternal).replace(/\/$/, '')

  const response = await $fetch<Video[]>(`${baseURL}/videos`);
  return response;
})