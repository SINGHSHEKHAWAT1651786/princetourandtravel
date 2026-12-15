import { site } from '../config/site';

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});
export const formatINR = (n) => inr.format(Math.round(n));

/**
 * Outstation fare estimate.
 * base = max(actualKm, days × minKmPerDay) × ratePerKm
 * plus driver allowance per day and night charge per night.
 * Tolls, parking and state tax are excluded and shown as such.
 */
export function estimateFare({ km, days, vehicle, roundTrip = true }) {
  const t = site.tariff;
  const d = Math.max(1, Math.floor(days || 1));
  const tripKm = Math.max(0, Number(km) || 0) * (roundTrip ? 2 : 1);
  const minKm = d * (vehicle.minKmPerDay ?? t.minKmPerDay);
  const billedKm = Math.max(tripKm, minKm);
  const kmCharge = billedKm * vehicle.ratePerKm;
  const driver = d * (vehicle.driverAllowance ?? t.driverAllowancePerDay);
  const nights = Math.max(0, d - 1) * t.nightChargePerNight;
  return {
    tripKm,
    minKm,
    billedKm,
    kmCharge,
    driver,
    nights,
    total: kmCharge + driver + nights,
    usedMinimum: minKm > tripKm,
  };
}

/** Lowest one-day fare: minimum km plus one day's driver allowance. */
export const dayMinimum = (vehicle) =>
  (vehicle.minKmPerDay ?? site.tariff.minKmPerDay) * vehicle.ratePerKm +
  (vehicle.driverAllowance ?? site.tariff.driverAllowancePerDay);
