import { faqs } from "@/lib/site";

export function FaqSection() {
  return (
    <div className="mx-auto w-full max-w-3xl divide-y divide-border">
      {faqs.map(({ q, a }) => (
        <details key={q} className="py-4">
          <summary className="cursor-pointer text-left text-base font-semibold">{q}</summary>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p>
        </details>
      ))}
    </div>
  );
}
