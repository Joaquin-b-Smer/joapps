import {
  AudioLines,
  CalendarClock,
  Clapperboard,
  Compass,
  FileText,
  Home,
  Layers,
  Mic,
  Music,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Wrench,
} from 'lucide-react';

const ICON_MAP = {
  AudioLines,
  CalendarClock,
  Clapperboard,
  Compass,
  FileText,
  Home,
  Layers,
  Mic,
  Music,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Wrench,
};

export function Icon({ name, size = 22, strokeWidth = 1.9, className = '' }) {
  const IconComponent = ICON_MAP[name] || Layers;
  return (
    <IconComponent
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden="true"
    />
  );
}
