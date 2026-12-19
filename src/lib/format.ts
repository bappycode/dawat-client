// 1250 -> "৳1,250". "en-US" gives plain thousands commas, which is what the design shows.
export const formatTaka = (amount: number) => `৳${amount.toLocaleString("en-US")}`;
