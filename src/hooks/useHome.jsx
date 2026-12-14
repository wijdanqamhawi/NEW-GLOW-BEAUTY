import { useQuery } from "@tanstack/react-query";
import { getHome } from "../api/homeApi";
import { useLanguageStore } from "../store/useLanguageStore";

export default function useHome() {
  const language = useLanguageStore((state) => state.language);

  return useQuery({
    queryKey: ["home", language],
    queryFn: () => getHome(),
    staleTime: 1000 * 60 * 5,
  });
}