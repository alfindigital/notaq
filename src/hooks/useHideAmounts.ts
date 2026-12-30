import { useQuery } from "@tanstack/react-query";
import { db } from "@/lib/storage";

export function useHideAmounts() {
  const { data: prefs } = useQuery({ queryKey: ["prefs"], queryFn: () => db.getPrefs() });
  return prefs?.hideAmounts ?? true;
}
