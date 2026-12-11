import { cacheLife } from "next/cache";

/** Copyright year. Cached for a day so the static shell stays static but rolls over at New Year. */
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <span>{new Date().getFullYear()}</span>;
}
