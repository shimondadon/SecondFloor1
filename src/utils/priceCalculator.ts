import { Apartment, DatePriceOverride } from "../types";

export interface PriceCalculationResult {
  totalPrice: number;
  averagePricePerNight: number;
  numberOfNights: number;
  breakdown: {
    date: string;
    dayNameHe: string;
    price: number;
    type: "midweek" | "weekend" | "override";
    labelHe?: string;
  }[];
}

const DAYS_HE = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];

export function calculateStayPrice(
  apartment: Apartment,
  startDateStr: string,
  endDateStr: string
): PriceCalculationResult {
  if (!startDateStr || !endDateStr) {
    return { totalPrice: 0, averagePricePerNight: 0, numberOfNights: 0, breakdown: [] };
  }

  const start = new Date(startDateStr);
  const end = new Date(endDateStr);

  if (isNaN(start.getTime()) || isNaN(end.getTime()) || start >= end) {
    return { totalPrice: 0, averagePricePerNight: 0, numberOfNights: 0, breakdown: [] };
  }

  const breakdown: PriceCalculationResult["breakdown"][] = [];
  let current = new Date(start);
  let total = 0;
  let nights = 0;

  const overrides = apartment.priceOverrides || [];

  // Iterate night-by-night (so less than end date)
  while (current < end) {
    const currentDateStr = current.toISOString().split("T")[0];
    const dayOfWeek = current.getDay(); // 0 = Sunday, ..., 6 = Saturday

    // 1. Check for specific date overrides
    const matchOverride = overrides.find((o) => {
      return currentDateStr >= o.startDate && currentDateStr <= o.endDate;
    });

    let price = apartment.pricePerNight; // default
    let type: "midweek" | "weekend" | "override" = "midweek";
    let labelHe: string | undefined = undefined;

    if (matchOverride) {
      price = matchOverride.price;
      type = "override";
      labelHe = matchOverride.labelHe;
    } else {
      // 2. Midweek vs Weekend (Thursday=4, Friday=5, Saturday=6 are weekend nights)
      const isWeekend = dayOfWeek === 4 || dayOfWeek === 5 || dayOfWeek === 6;
      if (isWeekend) {
        price = apartment.priceWeekend || apartment.pricePerNight;
        type = "weekend";
        labelHe = "סוף שבוע";
      } else {
        price = apartment.priceMidweek || apartment.pricePerNight;
        type = "midweek";
        labelHe = "אמצע שבוע";
      }
    }

    breakdown.push({
      date: currentDateStr,
      dayNameHe: DAYS_HE[dayOfWeek],
      price,
      type,
      labelHe,
    } as any);

    total += price;
    nights++;
    current.setDate(current.getDate() + 1);
  }

  return {
    totalPrice: total,
    numberOfNights: nights,
    averagePricePerNight: nights > 0 ? Math.round(total / nights) : 0,
    breakdown: breakdown as any,
  };
}
