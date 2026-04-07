const VAULT_STORAGE_KEY = "r3-progress-vault";

const DEFAULT_MILESTONES = [
  {
    day: 30,
    dayLabel: "Day 30",
    title: "Normalization",
    description: "Track scalp consistency, routine adherence, and the earliest stabilization signals."
  },
  {
    day: 60,
    dayLabel: "Day 60",
    title: "Anchoring",
    description: "Monitor reduction in visible shedding and adherence stability across the protocol."
  },
  {
    day: 90,
    dayLabel: "Day 90",
    title: "Density Review",
    description: "Compare photo entries and review the full 90-day recovery cycle."
  }
];

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function normalizeDate(value) {
  if (!value) {
    return null;
  }

  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function buildDefaultState() {
  return {
    protocolStartDate: null,
    completedDays: 0,
    totalDays: 90,
    photos: [],
    milestones: DEFAULT_MILESTONES
  };
}

export function getVaultState() {
  if (!canUseStorage()) {
    return buildDefaultState();
  }

  try {
    const raw = window.localStorage.getItem(VAULT_STORAGE_KEY);
    if (!raw) {
      return buildDefaultState();
    }

    return {
      ...buildDefaultState(),
      ...JSON.parse(raw)
    };
  } catch {
    return buildDefaultState();
  }
}

export function saveVaultState(nextState) {
  const state = {
    ...buildDefaultState(),
    ...nextState
  };

  if (canUseStorage()) {
    window.localStorage.setItem(VAULT_STORAGE_KEY, JSON.stringify(state));
  }

  return state;
}

export function setProtocolStartDate(date) {
  return saveVaultState({
    ...getVaultState(),
    protocolStartDate: normalizeDate(date)
  });
}

export function saveProgressPhoto(photo) {
  const current = getVaultState();
  const nextPhoto = {
    id: photo?.id || `photo-${Date.now()}`,
    savedAt: normalizeDate(photo?.savedAt || new Date()),
    url: photo?.url || "",
    note: photo?.note || ""
  };

  return saveVaultState({
    ...current,
    photos: [...current.photos, nextPhoto]
  });
}

export function updateCompletedDays(completedDays) {
  return saveVaultState({
    ...getVaultState(),
    completedDays: Number.isFinite(completedDays) ? Math.max(0, completedDays) : 0
  });
}

export function getVaultMilestones() {
  return getVaultState().milestones;
}

export function getAdherenceSnapshot() {
  const state = getVaultState();

  return {
    completedDays: state.completedDays,
    totalDays: state.totalDays
  };
}
