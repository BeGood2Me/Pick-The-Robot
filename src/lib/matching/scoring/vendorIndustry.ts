import type {
  CleaningProfile,
  RestaurantProfile,
  UserProfile,
  WarehouseProfile,
} from '../types';

/** Infer buyer industry tags from wizard answers (not a separate form field). */
export function profileIndustryTags(profile: UserProfile): string[] {
  switch (profile.category) {
    case 'cleaning':
      return cleaningIndustryTags(profile);
    case 'restaurant':
      return restaurantIndustryTags(profile);
    case 'warehouse':
      return warehouseIndustryTags(profile);
    default:
      return [];
  }
}

function cleaningIndustryTags(profile: CleaningProfile): string[] {
  const byEnv: Record<CleaningProfile['environmentType'], string[]> = {
    office: ['office', 'coworking', 'education', 'mixed_use'],
    retail: ['retail', 'hospitality', 'healthcare', 'mixed_use'],
    warehouse: ['warehouse', 'logistics', 'industrial', 'mixed'],
    industrial: ['industrial', 'manufacturing', 'logistics'],
    mixed: ['mixed_use', 'retail', 'office', 'warehouse', 'mixed'],
  };
  return byEnv[profile.environmentType] ?? [];
}

function restaurantIndustryTags(profile: RestaurantProfile): string[] {
  const byVenue: Record<RestaurantProfile['venueType'], string[]> = {
    qsr: ['qsr', 'fast_casual', 'cloud_kitchen'],
    full_service: ['full_service'],
    buffet: ['buffet', 'full_service'],
    hotel_restaurant: ['hotel_restaurant', 'full_service', 'food_hall'],
    food_hall: ['food_hall', 'qsr', 'full_service'],
  };
  return byVenue[profile.venueType] ?? [profile.venueType];
}

function warehouseIndustryTags(profile: WarehouseProfile): string[] {
  const tags = new Set<string>();

  if (profile.mainPainPoint === 'picking' || profile.picksPerDay >= 4_000) {
    tags.add('ecommerce');
    tags.add('retail_distribution');
    tags.add('3pl');
    tags.add('apparel');
    tags.add('healthcare_distribution');
  }

  if (profile.loadType === 'pallets' || profile.mainPainPoint === 'pallet_movement') {
    tags.add('manufacturing');
    tags.add('automotive');
    tags.add('food_beverage');
    tags.add('logistics');
  }

  if (profile.temperatureZone === 'cold') {
    tags.add('food_beverage');
  }

  if (profile.facilitySizeSqM < 6_000) {
    tags.add('ecommerce');
    tags.add('apparel');
  }

  if (profile.facilitySizeSqM >= 20_000) {
    tags.add('3pl');
    tags.add('manufacturing');
    tags.add('logistics');
  }

  if (profile.mainPainPoint === 'inventory') {
    tags.add('retail_distribution');
    tags.add('3pl');
  }

  if (tags.size === 0) {
    tags.add('3pl');
    tags.add('retail_distribution');
  }

  return [...tags];
}

/** Points added to use-case fit when vendor industries overlap inferred profile tags. */
export function industryAlignmentBonus(
  vendorIndustries: string[],
  profileTags: string[],
): number {
  const overlap = vendorIndustries.filter((industry) => profileTags.includes(industry));
  if (overlap.length >= 2) return 12;
  if (overlap.length === 1) return 7;
  return 0;
}