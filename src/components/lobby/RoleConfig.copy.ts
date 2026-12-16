export const ROLE_CONFIG_COPY = {
  bucketLabel: (index: number) => `Bucket ${String(index + 1)}`,
  hideExtraRoles: "Show fewer roles",
  noSearchResults: "No roles match your search.",
  searchPlaceholder: "Search roles…",
  showAllRoles: "Show all roles",
  title: "Configure Roles",
  uncategorizedLabel: "Other",
} as const;
