'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './FlightsClient.module.css';
import FlightCard from './FlightCard';
import Filters from './Filters';
import { airports, getAirport } from '@/lib/data/flights';
import type { Flight, CabinClass } from '@/types/flight';

const CABINS: { value: CabinClass; label: string }[] = [
  { value: 'economy', label: 'Economy' },
  { value: 'business', label: 'Business' },
  { value: 'first', label: 'First' },
];

export default function FlightsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const from = searchParams.get('from')?.toUpperCase() || 'LOS';
  const to = searchParams.get('to')?.toUpperCase() || 'LHR';
  const defaultDate = useMemo(
    // eslint-disable-next-line react-hooks/purity
    () => new Date(Date.now() + 86400000).toISOString().slice(0, 10),
    []
  );
  const date = searchParams.get('date') || defaultDate;
  const passengers = Number(searchParams.get('passengers') || 1);
  const cabin = (searchParams.get('cabin') as CabinClass) || 'economy';

  // Local form state — synced from URL whenever the URL changes
  const [form, setForm] = useState({ from, to, date, passengers, cabin });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm({ from, to, date, passengers, cabin });
  }, [from, to, date, passengers, cabin]);

  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch from our Next.js backend whenever the URL params change
  useEffect(() => {
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setError('');

    const params = new URLSearchParams({ from, to, cabin });
    fetch(`/api/flights?${params.toString()}`)
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setFlights(data.flights ?? []);
      })
      .catch(() => {
        if (!cancelled) setError('Could not load flights. Please try again.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [from, to, cabin]);

  // --- Filter state (client-side filtering on fetched results) ---
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [stops, setStops] = useState<'any' | '0' | '1'>('any');
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [timeWindows, setTimeWindows] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'price' | 'duration' | 'departure'>(
    'price'
  );

  // Reset filters when the route or cabin changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMaxPrice(null);
    setStops('any');
    setSelectedAirlines([]);
    setTimeWindows([]);
  }, [from, to, cabin]);

  const priceCeiling = useMemo(
    () => (flights.length ? Math.max(...flights.map((f) => f.price)) : 0),
    [flights]
  );

  const airlines = useMemo(
    () => Array.from(new Set(flights.map((f) => f.airline))).sort(),
    [flights]
  );

  const filtered = useMemo(() => {
    let result = [...flights];

    if (maxPrice !== null) result = result.filter((f) => f.price <= maxPrice);
    if (stops !== 'any')
      result = result.filter((f) => String(f.stops) === stops);
    if (selectedAirlines.length)
      result = result.filter((f) => selectedAirlines.includes(f.airline));

    if (timeWindows.length) {
      result = result.filter((f) => {
        const hour = parseInt(f.departTime.split(':')[0], 10);
        return timeWindows.some((w) => {
          if (w === 'early') return hour >= 0 && hour < 6;
          if (w === 'morning') return hour >= 6 && hour < 12;
          if (w === 'afternoon') return hour >= 12 && hour < 18;
          return hour >= 18 && hour <= 23; // evening
        });
      });
    }

    result.sort((a, b) => {
      if (sortBy === 'price') return a.price - b.price;
      if (sortBy === 'duration') return a.durationMinutes - b.durationMinutes;
      return a.departTime.localeCompare(b.departTime);
    });

    return result;
  }, [flights, maxPrice, stops, selectedAirlines, timeWindows, sortBy]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      from: form.from,
      to: form.to,
      date: form.date,
      passengers: String(form.passengers),
      cabin: form.cabin,
    });
    router.push(`/flights?${params.toString()}`);
  };

  const fromAirport = getAirport(from);
  const toAirport = getAirport(to);

  const prettyDate = new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className={styles.page}>
      {/* SEARCH HERO */}
      <div className={styles.searchHero}>
        <div className={styles.searchHeroInner}>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Find your next flight
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Compare fares across our partner airlines and book in minutes.
          </motion.p>

          <motion.form
            onSubmit={handleSearch}
            className={styles.searchBar}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className={styles.field}>
              <label>From</label>
              <select
                value={form.from}
                onChange={(e) => setForm({ ...form, from: e.target.value })}
              >
                {airports.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.city} ({a.code})
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label>To</label>
              <select
                value={form.to}
                onChange={(e) => setForm({ ...form, to: e.target.value })}
              >
                {airports.map((a) => (
                  <option key={a.code} value={a.code}>
                    {a.city} ({a.code})
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label>Depart</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div className={styles.field}>
              <label>Passengers</label>
              <input
                type="number"
                min={1}
                max={9}
                value={form.passengers}
                onChange={(e) =>
                  setForm({ ...form, passengers: Number(e.target.value) || 1 })
                }
              />
            </div>

            <div className={styles.field}>
              <label>Cabin</label>
              <select
                value={form.cabin}
                onChange={(e) =>
                  setForm({ ...form, cabin: e.target.value as CabinClass })
                }
              >
                {CABINS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className={styles.searchBtn}>
              Search
            </button>
          </motion.form>
        </div>
      </div>

      {/* RESULTS */}
      <div className={styles.resultsWrap}>
        <div className={styles.resultsHeader}>
          <div>
            <h2>
              {fromAirport?.city} → {toAirport?.city}
            </h2>
            <p className={styles.resultsSub}>
              {prettyDate} · {passengers}{' '}
              {passengers > 1 ? 'passengers' : 'passenger'} · {cabin}
            </p>
          </div>

          <div className={styles.sortWrap}>
            <label htmlFor="sort">Sort by</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'price' | 'duration' | 'departure')
              }
            >
              <option value="price">Price (low → high)</option>
              <option value="duration">Duration (shortest)</option>
              <option value="departure">Departure (earliest)</option>
            </select>
          </div>
        </div>

        <div className={styles.layout}>
          <Filters
            priceCeiling={priceCeiling}
            maxPrice={maxPrice}
            onMaxPriceChange={setMaxPrice}
            stops={stops}
            onStopsChange={setStops}
            airlines={airlines}
            selectedAirlines={selectedAirlines}
            onAirlinesChange={setSelectedAirlines}
            timeWindows={timeWindows}
            onTimeWindowsChange={setTimeWindows}
          />

          <div className={styles.list}>
            {loading && (
              <div className={styles.loading}>
                {[1, 2, 3].map((i) => (
                  <div key={i} className={styles.skeleton} />
                ))}
              </div>
            )}

            {!loading && error && <div className={styles.empty}>{error}</div>}

            {!loading && !error && filtered.length === 0 && (
              <div className={styles.empty}>
                <h3>No flights match your filters</h3>
                <p>Try widening your price range or clearing a few filters.</p>
              </div>
            )}

            {!loading && !error && filtered.length > 0 && (
              <AnimatePresence mode="popLayout">
                {filtered.map((flight, i) => (
                  <motion.div
                    key={flight.id}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, delay: i * 0.05 }}
                  >
                    <FlightCard flight={flight} passengers={passengers} />
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
