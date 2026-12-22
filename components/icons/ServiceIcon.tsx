import {
  Building2,
  ChartColumn,
  ClipboardList,
  Code2,
  Compass,
  Database,
  Globe,
  Kanban,
  Package,
  Plug,
  Smartphone,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

const icons: Record<ServiceIconName, LucideIcon> = {
  globe: Globe,
  smartphone: Smartphone,
  code: Code2,
  workflow: Workflow,
  users: Users,
  building: Building2,
  chart: ChartColumn,
  database: Database,
  clipboard: ClipboardList,
  kanban: Kanban,
  package: Package,
  plug: Plug,
  compass: Compass,
};

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
