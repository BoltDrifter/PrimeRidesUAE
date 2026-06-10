import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { vehicles, formatPrice } from "@/lib/vehicles";
import VehicleDetailClient from "@/components/VehicleDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return vehicles.map((vehicle) => ({
    id: vehicle.id,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const vehicle = vehicles.find((v) => v.id === id);

  if (!vehicle) {
    return { title: "Vehicle Not Found | Prime Rides" };
  }

  return {
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model} | Prime Rides Dubai`,
    description: `${vehicle.year} ${vehicle.make} ${vehicle.model} - ${formatPrice(vehicle.price)}. ${vehicle.mileage.toLocaleString("en-AE")} km, ${vehicle.bodyType}, ${vehicle.specs} Specs. Available at Prime Rides Cars Trading LLC, Dubai.`,
    openGraph: {
      title: `${vehicle.year} ${vehicle.make} ${vehicle.model} | Prime Rides`,
      description: `${formatPrice(vehicle.price)} · ${formatPrice(vehicle.mileage)} km · ${vehicle.specs} Specs`,
      images: [vehicle.images[0]],
    },
  };
}

export default async function VehicleDetailPage({ params }: Props) {
  const { id } = await params;
  const vehicle = vehicles.find((v) => v.id === id);

  if (!vehicle) {
    notFound();
  }

  return <VehicleDetailClient vehicle={vehicle} />;
}
