export function getQuoteService(value: unknown) {
  return value === "nbn-box-relocation" || value === "nbn-fttp-pathway" ? value : undefined;
}

export type QuoteService = NonNullable<ReturnType<typeof getQuoteService>>;

export const quoteDetailsByService: Record<QuoteService, string> = {
  "nbn-box-relocation": "Where is your NBN box now, and which room would you like it moved to?",
  "nbn-fttp-pathway": "Is the property single-storey or two-storey? Which room would you like the NBN box in? Let us know if an NBN appointment is already booked.",
};
