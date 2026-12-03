import {
  Bell,
  BookOpen,
  CalendarDays,
  Download,
  FlaskConical,
  GraduationCap,
  Images,
  LibraryBig,
  MapPin,
  Megaphone,
  Microscope,
  Monitor,
  Palette,
  PersonStanding,
  School,
  ShieldCheck,
  Trophy,
  Users,
  UsersRound,
} from "lucide-react";

const icons = {
  classroom: School,
  flask: FlaskConical,
  library: LibraryBig,
  computer: Monitor,
  sports: Trophy,
  shield: ShieldCheck,
  yoga: PersonStanding,
  art: Palette,
  people: UsersRound,
  science: Microscope,
  awareness: Megaphone,
  admissions: GraduationCap,
  academics: BookOpen,
  staff: Users,
  notices: Bell,
  gallery: Images,
  contact: MapPin,
  events: CalendarDays,
  downloads: Download,
} as const;

export type ContentIconName = keyof typeof icons;

export function ContentIcon({
  name,
  className,
}: {
  name: ContentIconName;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" className={className} />;
}
