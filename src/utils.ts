export const hostname = (url: string) => new URL(url).hostname.replace(/^www\./, "");
