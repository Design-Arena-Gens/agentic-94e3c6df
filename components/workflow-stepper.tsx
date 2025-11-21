type WorkflowStep = {
  title: string;
  detail: string;
};

type WorkflowStepperProps = {
  steps: WorkflowStep[];
};

export function WorkflowStepper({ steps }: WorkflowStepperProps) {
  return (
    <ol className="relative flex flex-col gap-6 border-l border-white/10 pl-6 md:grid md:grid-cols-3 md:border-l-0 md:pl-0 md:[&>li]:border-l md:[&>li]:border-white/10 md:[&>li]:pl-6">
      {steps.map((step, index) => (
        <li key={step.title} className="relative">
          <div className="absolute -left-6 top-1.5 flex h-3 w-3 items-center justify-center">
            <span className="inline-block h-3 w-3 rounded-full bg-brand shadow-[0_0_0_4px_rgba(37,99,235,0.35)] md:-left-[1.94rem]" />
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-sm">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-light">
              Step {index + 1}
            </span>
            <h4 className="mt-3 text-lg font-semibold text-white">{step.title}</h4>
            <p className="mt-2 text-sm text-slate-300">{step.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
