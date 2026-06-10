import { ChevronRight, Users, Cpu, Heart, Building2, LucideIcon } from "lucide-react";
import type { HomeFeature } from "../../lib/homeContent";

const ICONS: Record<HomeFeature["icon"], LucideIcon> = {
  users: Users,
  cpu: Cpu,
  heart: Heart,
  building: Building2,
};

type Props = {
  icon: HomeFeature["icon"];
  title: string;
  description: string;
  onClick?: () => void;
  compact?: boolean;
};

export function GlassCard({ icon, title, description, onClick, compact }: Props) {
  const Icon = ICONS[icon];
  const Tag = onClick ? "button" : "div";

  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`glass-card group flex w-full items-center gap-3 text-left transition-all duration-200 ${
        compact ? "p-3.5" : "p-4"
      } ${onClick ? "cursor-pointer hover:bg-white/80 hover:shadow-lg" : ""}`}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200/80 bg-blue-50/90 text-blue-700 shadow-sm">
        <Icon size={20} strokeWidth={1.75} />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="home-card-title text-sm leading-snug">{title}</h3>
        <p className="home-card-body mt-0.5 line-clamp-2 text-xs leading-relaxed">
          {description}
        </p>
      </div>
      {onClick && (
        <ChevronRight
          size={18}
          className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700"
        />
      )}
    </Tag>
  );
}
