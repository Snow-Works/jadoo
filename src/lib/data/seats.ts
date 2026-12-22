/** Deterministic seat map generator.

Given a flight ID, always produces the same occupied-seat pattern.
This is important: if seats "randomised" on refresh, users would
see different availability on every page load, which looks broken.

Occupancy is derived by hashing the flight ID and marking a subset
of seats as taken, sized so available seats ≈ flight.seatsLeft.

Layouts by cabin:
economy  → 3-3 (A B C | D E F)
business → 2-2 (A C   | D F)
first Class  → 1-2 (A     | D F)
 */

import type { CabinClass } from '@/types/flight';

export interface Seat {
  code: string; // "12A"
  row: number; // 12
  letter: string; // "A"
  occupied: boolean;
}

const LAYOUTS: Record<CabinClass, string[]> = {
  economy: ['A', 'B', 'C', 'D', 'E', 'F'],
  business: ['A', 'C', 'D', 'F'],
  first: ['A', 'D', 'F'],
};

/** Deterministic string hash → non-negative int. */
function hashCode(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function generateSeatMap(
  flightId: string,
  cabin: CabinClass,
  seatsLeft: number
): Seat[] {
  const letters = LAYOUTS[cabin];

  // Aim for ~3× the free-seat count so there's room to move around,
  // but cap between 4 and 20 rows so the grid stays usable.
  const targetCapacity = Math.max(seatsLeft * 3, 24);
  const rows = Math.min(
    Math.max(Math.ceil(targetCapacity / letters.length), 4),
    20
  );

  const totalSeats = rows * letters.length;
  const occupiedCount = Math.max(0, totalSeats - seatsLeft);
  const seed = hashCode(flightId);

  // Mark a deterministic subset as occupied.
  const occupiedIndexes = new Set<number>();
  for (let i = 0; i < occupiedCount; i++) {
    // `i * 7` spreads indices; `% totalSeats` wraps.
    occupiedIndexes.add((seed + i * 7) % totalSeats);
  }

  const seats: Seat[] = [];
  for (let r = 1; r <= rows; r++) {
    for (let l = 0; l < letters.length; l++) {
      const idx = (r - 1) * letters.length + l;
      seats.push({
        code: `${r}${letters[l]}`,
        row: r,
        letter: letters[l],
        occupied: occupiedIndexes.has(idx),
      });
    }
  }
  return seats;
}

/** Group a flat seat array into rows for easy rendering. */
export function groupByRow(seats: Seat[]): Seat[][] {
  const map = new Map<number, Seat[]>();
  for (const s of seats) {
    if (!map.has(s.row)) map.set(s.row, []);
    map.get(s.row)!.push(s);
  }
  return Array.from(map.values());
}
