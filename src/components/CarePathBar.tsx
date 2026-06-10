import { ArrowRight } from "lucide-react";
import { HOME_CARE_STEPS, getHomeStep } from "../lib/homeContent";
import { Language } from "../types";

type Props = {
  language: Language;
  activeStep: number;
};

export function CarePathBar({ language, activeStep }: Props) {
  return (
    <div className="glass-card pointer-events-auto mx-4 mb-4 p-4 md:mx-8 md:p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-stretch md:gap-2">
        {HOME_CARE_STEPS.map((step, index) => {
          const copy = getHomeStep(step.id, language);
          const isActive = index === activeStep;
          const isPast = index < activeStep;

          return (
            <div key={step.id} className="flex min-w-0 flex-1 items-center gap-2 md:gap-3">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors ${
                  isActive
                    ? "bg-blue-700 text-white shadow-md shadow-blue-700/30"
                    : isPast
                    ? "bg-blue-100 text-blue-800"
                    : "bg-white/80 text-slate-500 ring-1 ring-slate-200"
                }`}
              >
                {index + 1}
              </div>
              <div className="min-w-0 flex-1">
                <p
                  className={`home-card-title text-xs md:text-sm ${
                    isActive ? "text-blue-900" : ""
                  }`}
                >
                  {copy.title}
                </p>
                <p className="home-card-body hidden text-[11px] leading-snug sm:block">
                  {copy.desc}
                </p>
              </div>
              {index < HOME_CARE_STEPS.length - 1 && (
                <ArrowRight
                  size={16}
                  className="hidden shrink-0 text-slate-300 md:block"
                  aria-hidden
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
