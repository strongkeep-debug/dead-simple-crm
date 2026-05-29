export function sortContacts(contacts, sortKey, direction = "asc") {
  const multiplier = direction === "desc" ? -1 : 1;

  return [...contacts].sort((left, right) => {
    const leftValue = normalizeSortValue(left[sortKey], sortKey);
    const rightValue = normalizeSortValue(right[sortKey], sortKey);

    if (leftValue < rightValue) return -1 * multiplier;
    if (leftValue > rightValue) return 1 * multiplier;
    return left.name.localeCompare(right.name);
  });
}

export function paginateContacts(contacts, page, pageSize) {
  const totalPages = Math.max(1, Math.ceil(contacts.length / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * pageSize;

  return {
    rows: contacts.slice(start, start + pageSize),
    page: safePage,
    pageSize,
    totalPages,
    totalRows: contacts.length,
    rangeStart: contacts.length === 0 ? 0 : start + 1,
    rangeEnd: Math.min(start + pageSize, contacts.length)
  };
}

export function formatUpdatedDate(value) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value));
}

function normalizeSortValue(value, sortKey) {
  if (sortKey === "lastUpdated") {
    return new Date(value).getTime();
  }

  return String(value ?? "").toLowerCase();
}
