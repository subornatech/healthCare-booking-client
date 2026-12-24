"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { profileService } from "@/features/profile/api/profile.service";
import type { ProfileValues } from "@/features/profile/schemas/profile.schema";
import { queryKeys } from "@/lib/query/keys";

/** Load the authenticated user's editable profile from the API. */
export function useProfileQuery() {
  return useQuery({
    queryKey: queryKeys.profile.me(),
    queryFn: () => profileService.getMe(),
  });
}

/** Save name / phone / bio and refresh the cached profile. */
export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: ProfileValues) => profileService.updateMe(values),
    onSuccess: (updated) => {
      queryClient.setQueryData(queryKeys.profile.me(), updated);
    },
  });
}

/** Upload a base64 avatar through the backend ImgBB proxy. */
export function useUploadProfileImageMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (image: string) => profileService.uploadProfileImage(image),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.profile.me() });
    },
  });
}
