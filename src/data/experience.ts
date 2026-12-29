export interface TimelineEntry {
  period: string;
  title: string;
  place: string;
  detail?: string;
}

// Real experience and education only, most recent first.
// Add work terms, clubs, or coursework as new entries.
export const timeline: TimelineEntry[] = [
  {
    period: "Sep 2026 – Present",
    title: "Electrical Low Voltage Team Member",
    place: "Formula SAE • Edmonton, AB",
  },
  {
    period: "Sep 2025 – Sep 2026",
    title: "Radio Frequency Team Member",
    place: "AlbertaSat",
  },
  {
    period: "Jan 2023 – Sep 2024",
    title: "Member and Board (Nominee)",
    place: "CIIRSA, Fort McMurray",
    detail:
      "Delivered workshops and seminars for newcomers to Fort McMurray and conducted outreach calls to renew members' annual memberships.",
  },
  {
    period: "Expected 2029",
    title: "B.Sc. Electrical Engineering (Co-op)",
    place: "University of Alberta",
    detail:
      "4 of 8 academic terms complete.",
  },
];

export interface RecognitionEntry {
  period: string;
  title: string;
  place: string;
  category: "Scholarships & Awards" | "Certifications";
}

// Scholarships, awards, and certifications — kept separate from the timeline
// above since these are credentials/recognition, not roles held over time.
export const recognition: RecognitionEntry[] = [
  {
    period: "2025 – 2026",
    title: "ATCO Centennial Award",
    place: "ATCO",
    category: "Scholarships & Awards",
  },
  {
    period: "2024 – 2025",
    title: "Jason Lang Scholarship",
    place: "University of Alberta",
    category: "Scholarships & Awards",
  },
  {
    period: "2024 – 2025",
    title: "Speaker of the Week (5x)",
    place: "UAPSSA",
    category: "Scholarships & Awards",
  },
  {
    period: "July 2025",
    title: "PCB Basic Design Course",
    place: "Altium Education",
    category: "Certifications",
  },
  {
    period: "Feb 2025",
    title: "WHMIS",
    place: "University of Alberta",
    category: "Certifications",
  },
];
