/** Lifecycle stages a requester can say they are interested in (stored in access_requests.interests). */
export const INTEREST_OPTIONS = [
  { value: "pre_sales", label: "Pre-sales" },
  { value: "discovery", label: "Discovery" },
  { value: "design", label: "Design" },
  { value: "implementation", label: "Implementation" },
  { value: "deployment", label: "Deployment" },
] as const;

export const TEAM_SIZE_OPTIONS = [
  { value: "1", label: "Just me" },
  { value: "2-10", label: "2 to 10 people" },
  { value: "11-50", label: "11 to 50 people" },
  { value: "51-200", label: "51 to 200 people" },
  { value: "200+", label: "More than 200 people" },
] as const;
