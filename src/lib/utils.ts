export function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/** 5000 -> "$5,000" */
export function formatUsd(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}
