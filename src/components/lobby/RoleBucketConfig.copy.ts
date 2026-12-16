export const ROLE_BUCKET_CONFIG_COPY = {
  addBucket: "Add bucket",
  addRole: "Add role…",
  bucketNamePlaceholder: (index: number) => `Bucket ${String(index + 1)}`,
  /** Bucket-level toggle — only shown when the bucket has non-unique roles. */
  bucketUnique: "Limit to one copy per role",
  /** Error shown when the total max draw capacity is less than the bucket's playerCount. */
  errorInsufficientCapacity: (maxCapacity: number, playerCount: number) =>
    `Not enough role capacity to fill this bucket (can fill at most ${String(maxCapacity)} of ${String(playerCount)})`,
  noRoles: "No roles added yet.",
  playerCount: "Players",
  removeBucket: "Remove bucket",
  removeRole: "Remove",
  /** Badge shown on inherently unique roles (max 1 enforced, cannot be toggled). */
  uniqueBadge: "Unique",
} as const;
