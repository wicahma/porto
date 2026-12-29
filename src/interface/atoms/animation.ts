export type direction =
  | "to-left"
  | "to-top"
  | "to-right"
  | "to-bottom"
  | "to-center";

export interface IStaggerProps {
  direction?: direction;
  children: React.ReactNode;
  delay?: number;
  className?: string;
  itemClassName?: string;
  staggerChildren?: number;
}
