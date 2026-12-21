/**
 * SERVICES: confirmed services only.
 * `icon` must be a key of iconMap in src/lib/icons.ts.
 */
import type { IllustrationVariant } from "../components/Illustration";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  illustration: IllustrationVariant;
}

export const services: Service[] = [
  {
    id: "poultry-defeathering",
    title: "Poultry Defeathering",
    description: "We defeather poultry birds for customers.",
    icon: "feather",
    image: "/images/defeathering.jpg",
    illustration: "defeather",
  },
];
