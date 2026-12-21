/**
 * PRODUCT CATALOGUE: confirmed products only. No prices or stock levels are shown;
 * customers are asked to call or WhatsApp to confirm availability.
 *
 * To add a product: add an entry below. `image` is a photo you place in /public/images/;
 * until that file exists, the matching illustration (`illustration`) is shown.
 */
import type { IllustrationVariant } from "../components/Illustration";

export const productCategories = ["Fresh Eggs", "Poultry Birds", "Other Poultry Products"] as const;
export type ProductCategory = (typeof productCategories)[number];

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  image: string;
  illustration: IllustrationVariant;
}

export const products: Product[] = [
  {
    id: "fresh-eggs",
    name: "Fresh Eggs",
    category: "Fresh Eggs",
    description: "Fresh eggs from White Eagle. Call or message us to ask about quantities and availability.",
    image: "/images/eggs.jpg",
    illustration: "eggs",
  },
  {
    id: "live-chickens",
    name: "Live Chickens",
    category: "Poultry Birds",
    description: "Live chickens. Call or message us to ask about availability.",
    image: "/images/chickens.jpg",
    illustration: "chicken",
  },
  {
    id: "turkeys",
    name: "Turkeys",
    category: "Poultry Birds",
    description: "Turkeys. Call or message us to ask about availability.",
    image: "/images/turkeys.jpg",
    illustration: "turkey",
  },
  {
    id: "other-poultry-products",
    name: "Other Poultry Products",
    category: "Other Poultry Products",
    description: "Looking for another poultry product? Tell us what you need and we will let you know.",
    image: "/images/other-poultry.jpg",
    illustration: "poultry",
  },
];
