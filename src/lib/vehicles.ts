export interface Vehicle {
  id: string;
  make: string;
  model: string;
  year: number;
  mileage: number; // km
  price: number; // AED
  bodyType: "SUV" | "Sedan" | "Coupe" | "Sports";
  fuelType: "Petrol" | "Hybrid" | "Diesel" | "Electric";
  transmission: "Automatic" | "Manual";
  specs: "GCC" | "Premium" | "Import";
  color: string;
  engine: string;
  status: "Available" | "Just Arrived" | "Reserved" | "Special Price";
  images: string[];
  description: string;
  features: string[];
}

export const vehicles: Vehicle[] = [
  {
    id: "pr-001",
    make: "Mercedes-Benz",
    model: "GLE 53 AMG Coupe",
    year: 2023,
    mileage: 18500,
    price: 389000,
    bodyType: "SUV",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "GCC",
    color: "Obsidian Black Metallic",
    engine: "3.0L V6 Turbo + EQ Boost",
    status: "Just Arrived",
    images: [
      "https://images.unsplash.com/photo-1609521655566-e56cc3345421?w=1200",
      "https://images.unsplash.com/photo-1609521655532-2969700402c6?w=1200",
      "https://images.unsplash.com/photo-1609521666096-e22fc9fd8c62?w=1200",
    ],
    description:
      "The Mercedes-Benz GLE 53 AMG Coupe combines SUV practicality with coupe-like styling and AMG performance. Equipped with the advanced 3.0L inline-6 turbo engine with EQ Boost mild-hybrid technology, this GCC-spec example delivers 429 hp with exceptional refinement. Finished in Obsidian Black with a stunning AMG interior, this vehicle represents the perfect balance of luxury and sportiness.",
    features: [
      "AMG Performance Exhaust System",
      "AMG Ride Control+ Air Suspension",
      "Panoramic Sliding Sunroof",
      "Burmester® 3D Surround Sound",
      "MBUX Augmented Reality Navigation",
      "Active Parking Assist with 360° Camera",
      "Heated & Ventilated Front Seats",
      "Wireless Charging & Apple CarPlay",
    ],
  },
  {
    id: "pr-002",
    make: "BMW",
    model: "740Li M Sport",
    year: 2024,
    mileage: 8900,
    price: 459000,
    bodyType: "Sedan",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "GCC",
    color: "Mineral White Metallic",
    engine: "3.0L Twin-Turbo Straight-6",
    status: "Available",
    images: [
      "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?w=1200",
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200",
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200",
    ],
    description:
      "The BMW 7 Series represents the pinnacle of luxury sedans. This 2024 740Li M Sport in Mineral White offers the extended wheelbase for maximum rear passenger comfort. Powered by BMW's silky-smooth 3.0L Twin-Turbo Straight-6, it delivers effortless performance while the M Sport package adds aggressive styling touches. The interior is a sanctuary of technology and comfort.",
    features: [
      "BMW Curved Display with iDrive 8.5",
      "Executive Lounge Rear Seating",
      "Bowers & Wilkins Diamond Surround Sound",
      "Sky Lounge Panoramic Glass Roof",
      "Active Driving Assistant Pro",
      "Laserlight Headlights with BMW IconicGlow",
      "Craftsmanship Merino Leather",
      "Four-Zone Automatic Climate Control",
    ],
  },
  {
    id: "pr-003",
    make: "Porsche",
    model: "Cayenne Turbo GT",
    year: 2023,
    mileage: 12000,
    price: 625000,
    bodyType: "SUV",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "Premium",
    color: "Carrara White Metallic",
    engine: "4.0L V8 Twin-Turbo",
    status: "Available",
    images: [
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1200",
      "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?w=1200",
    ],
    description:
      "The Porsche Cayenne Turbo GT is the ultimate performance SUV. With a 4.0L V8 Twin-Turbo producing 631 hp, it can sprint from 0-100 km/h in just 3.3 seconds. This Premium spec example features the lightweight sports package, ceramic composite brakes, and the full Burmester high-end sound system. A true driver's SUV that defies its category.",
    features: [
      "Porsche Ceramic Composite Brakes (PCCB)",
      "Active Roll Stabilization",
      "Rear-Axle Steering",
      "Sport Exhaust System",
      "Burmester® High-End 3D Sound",
      "Adaptive Sport Seats Plus (18-way)",
      "GT Interior Package in Neodyme",
      "Night Vision Assist",
    ],
  },
  {
    id: "pr-004",
    make: "Lexus",
    model: "LX 600 F Sport",
    year: 2024,
    mileage: 5200,
    price: 535000,
    bodyType: "SUV",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "GCC",
    color: "Manganese Luster Metallic",
    engine: "3.5L V6 Twin-Turbo",
    status: "Special Price",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200",
      "https://images.unsplash.com/photo-1532974297617-c0f05fe48bff?w=1200",
    ],
    description:
      "The Lexus LX 600 is the flagship full-size luxury SUV, purpose-built for those who demand capability without compromising comfort. This F Sport model adds a more aggressive aesthetic while retaining the legendary Lexus reliability. The twin-turbo V6 provides ample power while the interior is appointed with the finest materials Lexus offers.",
    features: [
      "Lexus Safety System+ 3.0",
      "Multi-Terrain Select with Crawl Control",
      "Adaptive Variable Suspension",
      "Mark Levinson® Reference Audio",
      "Heated & Ventilated Second-Row Seats",
      "Head-Up Display",
      "Panoramic View Monitor",
      "Cool Box & Rear Entertainment System",
    ],
  },
  {
    id: "pr-005",
    make: "Audi",
    model: "RS7 Sportback Performance",
    year: 2023,
    mileage: 14300,
    price: 498000,
    bodyType: "Coupe",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "Premium",
    color: "Nardo Grey",
    engine: "4.0L V8 Twin-Turbo",
    status: "Available",
    images: [
      "https://images.unsplash.com/photo-1606152421802-db97b9c7a6b5?w=1200",
      "https://images.unsplash.com/photo-1606152421802-db97b9c7a6b5?w=1200",
    ],
    description:
      "The Audi RS7 Sportback Performance is a masterpiece of engineering, combining a breathtaking 621 hp twin-turbo V8 with the practicality of a five-door liftback. In Nardo Grey with the Performance package, this example features carbon-ceramic brakes, RS sport suspension with Dynamic Ride Control, and the full Audi virtual cockpit plus suite.",
    features: [
      "RS Dynamic Package with Carbon Ceramic Brakes",
      "RS Sport Exhaust with Black Tips",
      "Dynamic Ride Control Suspension",
      "Bang & Olufsen 3D Advanced Sound",
      "RS Sports Seats with Honeycomb Stitching",
      "Valcona Leather Upholstery",
      "Audi Laser Light Headlights",
      "Night Vision Assistant",
    ],
  },
  {
    id: "pr-006",
    make: "Range Rover",
    model: "Sport SV",
    year: 2024,
    mileage: 3100,
    price: 695000,
    bodyType: "SUV",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "Premium",
    color: "Santorini Black",
    engine: "4.4L V8 Twin-Turbo",
    status: "Just Arrived",
    images: [
      "https://images.unsplash.com/photo-1606664514619-ea18a24d03c2?w=1200",
    ],
    description:
      "The Range Rover Sport SV is the most dynamically capable, design-led, and exclusive Range Rover Sport ever created. Powered by a 4.4L V8 Twin-Turbo delivering 626 hp, this SV model features 23-inch carbon fiber wheels, Brembo Octyma 8-piston carbon-ceramic brakes, and the incredible 6D Dynamics air suspension system.",
    features: [
      "SV Exterior & Interior Specification",
      "Carbon Fiber Wheels (23-inch)",
      "Brembo Octyma Carbon-Ceramic Brakes",
      "6D Dynamics Air Suspension",
      "Meridian Signature Sound System",
      "SV Performance Seats",
      "Carbon Fiber Interior Trim",
      "Dynamic Response Pro",
    ],
  },
  {
    id: "pr-007",
    make: "Mercedes-Benz",
    model: "S 580 L Maybach",
    year: 2024,
    mileage: 6700,
    price: 725000,
    bodyType: "Sedan",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "GCC",
    color: "Nautical Blue Metallic",
    engine: "4.0L V8 Twin-Turbo",
    status: "Reserved",
    images: [
      "https://images.unsplash.com/photo-1622199265457-76700fd1edf9?w=1200",
    ],
    description:
      "The Mercedes-Maybach S 580 L represents the absolute pinnacle of automotive luxury. With its extended wheelbase, the Maybach offers limousine-like rear accommodation with reclining executive seats. The twin-turbo V8 provides silent, effortless propulsion while the interior is a masterclass in craftsmanship with exclusive materials available only in the Maybach line.",
    features: [
      "Maybach Executive Rear Seats with Massage",
      "Burmester® High-End 4D Surround Sound",
      "MBUX High-End Rear Seat Entertainment",
      "Air Balance® Cabin Fragrance System",
      "ENERGIZING Comfort Plus",
      "Active Ambient Lighting with 253 LEDs",
      "Chauffeur Package with Reclining Rear Seat",
      "Maybach Exclusive Nappa Leather",
    ],
  },
  {
    id: "pr-008",
    make: "Ferrari",
    model: "Roma",
    year: 2022,
    mileage: 8900,
    price: 895000,
    bodyType: "Sports",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "Import",
    color: "Rosso Corsa",
    engine: "3.9L V8 Twin-Turbo",
    status: "Available",
    images: [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200",
    ],
    description:
      "The Ferrari Roma is a modern masterpiece that captures the spirit of 1960s Rome with its timeless elegance and exhilarating performance. The 3.9L V8 produces 612 hp, launching the Roma to 100 km/h in just 3.4 seconds. This Rosso Corsa example is beautifully specified with carbon fiber details and the full Ferrari interior luxury package.",
    features: [
      "Ferrari Magneride Dual-Coil Suspension",
      "Carbon Fiber Driver Zone & Interior Details",
      "Ferrari Side Slip Control 6.0",
      "8-Speed DCT Transmission",
      "V8 Biturbo Engine (612 hp)",
      "Adventure Dashboard with 16-inch Curved Screen",
      "Frau Semi-Aniline Leather Interior",
      "Front Lift System",
    ],
  },
  {
    id: "pr-009",
    make: "BMW",
    model: "M4 Competition xDrive",
    year: 2024,
    mileage: 4100,
    price: 375000,
    bodyType: "Coupe",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "GCC",
    color: "Brooklyn Grey Metallic",
    engine: "3.0L Twin-Turbo Straight-6",
    status: "Special Price",
    images: [
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1200",
    ],
    description:
      "The BMW M4 Competition xDrive is the ultimate driving machine in its most capable form. With M xDrive providing exceptional traction and a 503 hp twin-turbo straight-6, this M4 delivers supercar performance in a refined coupe package. Finished in the iconic Brooklyn Grey with the full M Carbon Package.",
    features: [
      "M Carbon Ceramic Brakes",
      "M Carbon Bucket Seats",
      "M Driver's Package (290 km/h V-Max)",
      "M xDrive with Active M Differential",
      "Harman Kardon Surround Sound",
      "Laserlight Headlights",
      "Drive Recorder & Active Park Assist",
      "Live Cockpit Professional with M View",
    ],
  },
  {
    id: "pr-010",
    make: "Mercedes-Benz",
    model: "G 63 AMG",
    year: 2023,
    mileage: 15900,
    price: 795000,
    bodyType: "SUV",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "GCC",
    color: "Designo Diamond White",
    engine: "4.0L V8 Twin-Turbo",
    status: "Just Arrived",
    images: [
      "https://images.unsplash.com/photo-1520031445936-88c1d1c6b7f6?w=1200",
    ],
    description:
      "The Mercedes-AMG G 63 needs no introduction. An icon that combines unparalleled off-road capability with AMG performance and handcrafted luxury. This GCC-spec example in Designo Diamond White features the AMG Performance exhaust system, exclusive interior package, and the full G-Manufaktur personalization program.",
    features: [
      "AMG Performance Exhaust System",
      "G-Manufaktur Exclusive Interior Package",
      "Active Multicontour Seat Package",
      "Burmester® High-End 3D Surround Sound",
      "AMG Ride Control Suspension",
      "Widescreen Cockpit",
      "360° Camera with Off-Road View",
      "Thermotronic Automatic Climate Control",
    ],
  },
  {
    id: "pr-011",
    make: "Lamborghini",
    model: "Urus Performante",
    year: 2023,
    mileage: 7200,
    price: 975000,
    bodyType: "SUV",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "Premium",
    color: "Grigio Telesto",
    engine: "4.0L V8 Twin-Turbo",
    status: "Available",
    images: [
      "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=1200",
    ],
    description:
      "The Lamborghini Urus Performante is the most powerful and dynamic Urus ever created. With 666 hp and a weight reduction of 47 kg over the standard Urus, it offers truly supercar-beating performance from an SUV. Finished in Grigio Telesto with Performante exclusive details.",
    features: [
      "Performante Specific Aerodynamics Package",
      "Strada, Sport, Corsa, and Rally Drive Modes",
      "Titanium Performance Exhaust",
      "Carbon Fiber Hood & Spoiler",
      "Bang & Olufsen Sound System",
      "Performante Seats in Alcantara",
      "Rear-Axle Steering",
      "21-inch Wheels with Pirelli P Zero Trofeo R",
    ],
  },
  {
    id: "pr-012",
    make: "Audi",
    model: "R8 V10 Performance RWD",
    year: 2022,
    mileage: 10500,
    price: 725000,
    bodyType: "Sports",
    fuelType: "Petrol",
    transmission: "Automatic",
    specs: "Premium",
    color: "Daytona Grey",
    engine: "5.2L V10 Naturally Aspirated",
    status: "Special Price",
    images: [
      "https://images.unsplash.com/photo-1603584173870-7f23fd4c1f5f?w=1200",
    ],
    description:
      "The Audi R8 V10 Performance RWD is a celebration of naturally aspirated engineering. Its 5.2L V10 produces 562 hp sent exclusively to the rear wheels for a pure, engaging driving experience. This is one of the last naturally aspirated V10s in production, making it a future classic. Finished in Daytona Grey with the Carbon Package.",
    features: [
      "V10 5.2L Naturally Aspirated Engine",
      "Rear-Wheel Drive with Performance Torque Vectoring",
      "Carbon Fiber Engine Bay Trim",
      "Bang & Olufsen Premium Sound",
      "Carbon Ceramic Brakes",
      "OLED Tail Lights with Dynamic Indicators",
      "Sports Exhaust System",
      "Laser Light Headlights",
    ],
  },
];

export const bodyTypes = ["SUV", "Sedan", "Coupe", "Sports"] as const;
export const makes = [
  "Mercedes-Benz",
  "BMW",
  "Porsche",
  "Lexus",
  "Audi",
  "Range Rover",
  "Ferrari",
  "Lamborghini",
] as const;

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatMileage(mileage: number): string {
  return new Intl.NumberFormat("en-AE").format(mileage) + " km";
}
