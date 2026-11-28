import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
}

export function HandSparkle({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("text-[#D15A2A]", className)}
    >
      <path
        d="M12 2.5C12.3 7.6 13.7 10.6 21.5 12C13.8 13.4 12.3 16.4 12 21.5C11.7 16.4 10.2 13.4 2.5 12C10.2 10.6 11.7 7.6 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandUnderline({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 180 14"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("pointer-events-none text-[#D15A2A]/85", className)}
    >
      <path
        d="M2.5 10.2C44.5 5.4 114.2 3.8 177.5 8.1"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M18 12.4C68.4 9.1 122.7 8.4 166.2 10.7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function HandArrowDown({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 32"
      fill="none"
      aria-hidden="true"
      className={cn("text-[#B8522A]", className)}
    >
      <path
        d="M5 4.5C17.5 6.2 26.8 13.5 27.6 26.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M21.2 22.1C24.2 24.4 26.5 26.6 27.8 28.2C29.4 25.9 31.1 23.4 32.8 20.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandFlameDoodle({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={cn("text-[#D15A2A]", className)}
    >
      <path
        d="M18.4 4.2C20.8 9.2 26.6 12.5 27.2 19.8C27.7 25.8 23.3 30.8 18 30.8C12.7 30.8 8.6 26.4 9 20.6C9.4 15.1 12.4 13.4 13.8 10.6C14.7 12.3 15.8 13.1 16.4 13.2C15.9 9.8 16.9 6.6 18.4 4.2Z"
        fill="#D15A2A"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15" cy="21" r="1.2" fill="#1F1C18" />
      <circle cx="21" cy="21" r="1.2" fill="#1F1C18" />
      <path
        d="M15.4 24.1C16.8 25.6 19.2 25.6 20.6 24.1"
        stroke="#1F1C18"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
