type FAQItem = {
  question: string;
  answer: string;
};

type FAQProps = {
  items: FAQItem[];
};

export function FAQ({ items }: FAQProps) {
  return (
    <dl className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.question}
          className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-sm transition hover:border-brand hover:bg-white/10"
        >
          <dt className="text-base font-semibold text-white">{item.question}</dt>
          <dd className="mt-2 text-sm text-slate-300 leading-relaxed">
            {item.answer}
          </dd>
        </div>
      ))}
    </dl>
  );
}
