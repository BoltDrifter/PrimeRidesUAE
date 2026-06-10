import type { Metadata } from "next";
import InventoryGrid from "@/components/InventoryGrid";

export const metadata: Metadata = {
  title: "Inventory | Prime Rides - Luxury Pre-Owned Cars in Dubai",
  description:
    "Browse our hand-selected inventory of premium pre-owned vehicles in Dubai. Filter by make, model, price, and specs. GCC spec luxury cars with full warranty.",
};

export default function InventoryPage() {
  return <InventoryGrid />;
}
