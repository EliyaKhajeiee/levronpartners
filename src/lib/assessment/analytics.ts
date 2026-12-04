import { track } from "@vercel/analytics";
import { trackMeta, trackMetaCustom } from "@/lib/metaPixel";

export type AssessmentEvent =
  | "assessment_start"
  | "assessment_50_percent"
  | "assessment_email_gate_view"
  | "assessment_lead_created"
  | "assessment_calendar_time_selected"
  | "assessment_calendar_skipped"
  | "assessment_calendar_idle_abandon"
  | "assessment_session_requested"
  | "assessment_results_view"
  | "assessment_export_pdf";

export function trackAssessment(event: AssessmentEvent, properties?: Record<string, string | number | boolean | null>): void {
  track(event, properties);
  // 2026-12-04: the assessment's key steps also go to Meta, as standard
  // events where one fits so ads can optimize toward them.
  if (event === "assessment_start") trackMetaCustom("AssessmentStart");
  if (event === "assessment_lead_created") trackMeta("Lead", { content_category: "assessment" });
  if (event === "assessment_session_requested") trackMeta("Schedule", { content_category: "assessment-session" });
}
