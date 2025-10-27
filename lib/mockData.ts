import { scopes } from "@/types/domain";

export type JurisdictionOption = {
  id: string;
  jurisdictionName: string;
  formattedAddress: string;
};

const mockJurisdictions: JurisdictionOption[] = [
  {
    id: "11111111-1111-1111-1111-111111111111",
    jurisdictionName: "Flagstaff, AZ",
    formattedAddress: "123 Aspen Ave, Flagstaff AZ"
  },
  {
    id: "22222222-2222-2222-2222-222222222222",
    jurisdictionName: "Phoenix, AZ",
    formattedAddress: "456 Desert Blvd, Phoenix AZ"
  },
  {
    id: "33333333-3333-3333-3333-333333333333",
    jurisdictionName: "Sedona, AZ",
    formattedAddress: "789 Red Rock Rd, Sedona AZ"
  }
];

export const mockJurisdictionLookup = (query: string): JurisdictionOption[] => {
  if (!query) return [];
  return mockJurisdictions.filter((jurisdiction) =>
    jurisdiction.formattedAddress.toLowerCase().includes(query.toLowerCase())
  );
};

export type ScopeOption = {
  key: (typeof scopes)[number];
  title: string;
  description: string;
  highlights: string[];
};

export const scopeOptions: ScopeOption[] = [
  {
    key: "kitchen_remodel",
    title: "Kitchen Remodel",
    description: "Refresh your kitchen layout, electrical, and finishes.",
    highlights: [
      "Drawings must show existing vs new walls",
      "Capture appliance circuits and lighting",
      "Include cabinet, hood, and island details"
    ]
  },
  {
    key: "bath_remodel",
    title: "Bathroom Remodel",
    description: "Update fixtures, layout, and ventilation.",
    highlights: [
      "Provide plumbing riser diagram",
      "Show exhaust fan duct routing",
      "Document GFCI/AFCI circuits"
    ]
  },
  {
    key: "addition",
    title: "Home Addition",
    description: "Add conditioned square footage and structural work.",
    highlights: [
      "Site, floor, elevation, and energy calcs",
      "Structural sheets with load path",
      "Manual J/S/D as required"
    ]
  },
  {
    key: "service_upgrade",
    title: "Electrical Service Upgrade",
    description: "Upgrade meter, panel, or service entrance.",
    highlights: [
      "Single-line diagram",
      "Load calculation",
      "Utility coordination notes"
    ]
  },
  {
    key: "hvac_changeout",
    title: "HVAC Change-out",
    description: "Replace furnace, condenser, or air handler.",
    highlights: ["Manual J/S", "Mechanical schedule", "Refrigerant line sizing"]
  },
  {
    key: "windows_doors",
    title: "Windows & Doors",
    description: "Swap windows or doors with matching sizes.",
    highlights: ["Product specs", "Tempered glass locations", "U-factor compliance"]
  },
  {
    key: "deck_patio",
    title: "Deck or Patio",
    description: "Build or modify exterior decks and patios.",
    highlights: ["Footing layout", "Ledger connection", "Guardrail details"]
  },
  {
    key: "water_heater",
    title: "Water Heater",
    description: "Replace or relocate water heater.",
    highlights: ["Equipment cut sheet", "Expansion tank", "Combustion air"]
  }
];
