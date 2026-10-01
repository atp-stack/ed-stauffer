import { GhostLight } from "@/components/GhostLight";

export default function Loading() {
  return (
    <div role="status" className="flex min-h-svh flex-col items-center justify-center gap-6">
      <GhostLight size={112} />
      <p className="label text-ash">Bringing up the lights</p>
    </div>
  );
}
