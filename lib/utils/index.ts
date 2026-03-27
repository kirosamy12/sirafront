import { clsx, type ClassValue } from "clsx";

// Utility to merge Tailwind classes safely
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
