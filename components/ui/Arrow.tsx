import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";

/** Directional icons. */
export const Arrow = ({ className = "" }: { className?: string }) => <ArrowRight aria-hidden className={` ${className}`} size={16} />;
export const ArrowOut = ({ className = "" }: { className?: string }) => <ArrowUpRight aria-hidden className={` ${className}`} size={16} />;
export const Chevron = ({ className = "" }: { className?: string }) => <ChevronRight aria-hidden className={` ${className}`} size={16} />;
