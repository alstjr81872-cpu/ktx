import { MAX_MONITORS } from "@/lib/monitor";
export const dynamic = "force-dynamic";
export function GET() {
  return Response.json({
    status: "ok",
    app: "seat-watch",
    provider: "korail",
    maxMonitors: MAX_MONITORS,
    scope: "application-only",
  });
}
