import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../api/profileApi";
import { useAuthStore } from "../store/useAuthStore";

export default function useProfile() {
  const token = useAuthStore((state) => state.token);

  return useQuery({
    queryKey: ["profile", token],
    queryFn: getProfile,
    enabled: !!token,
  });
}