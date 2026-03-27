export const USER = {
  name: 'Sarah',
  fullName: 'Sarah Chen',
  tier: 'Gold',
  points: 47820,
  nextTier: 'Platinum',
  nextTierAt: 50000,
};

export const FLIGHTS = [
  {
    id: 'AL-2847',
    from: 'JFK',
    fromCity: 'New York',
    to: 'LAX',
    toCity: 'Los Angeles',
    date: 'Apr 12, 2026',
    depart: '8:30 AM',
    arrive: '11:45 AM',
    status: 'On Time',
    statusType: 'success',
    gate: 'B22',
    duration: '5h 15m',
    progress: 0.65,
    seat: '14A',
    cls: 'Economy Plus',
    aircraft: 'A320neo',
  },
  {
    id: 'AL-1390',
    from: 'LAX',
    fromCity: 'Los Angeles',
    to: 'ORD',
    toCity: 'Chicago',
    date: 'Apr 15, 2026',
    depart: '2:10 PM',
    arrive: '8:25 PM',
    status: 'Delayed 45m',
    statusType: 'danger',
    gate: 'C11',
    duration: '4h 15m',
    progress: 0,
    seat: '7C',
    cls: 'Business',
    aircraft: 'B737 MAX',
  },
  {
    id: 'AL-5510',
    from: 'ORD',
    fromCity: 'Chicago',
    to: 'BOS',
    toCity: 'Boston',
    date: 'Apr 15, 2026',
    depart: '9:40 PM',
    arrive: '12:55 AM',
    status: 'At Risk',
    statusType: 'warning',
    gate: 'F3',
    duration: '2h 15m',
    progress: 0,
    seat: '22F',
    cls: 'Economy',
    aircraft: 'E175',
  },
];

export const NOTIFICATIONS = [
  {
    id: 1,
    flight: 'AL-1390',
    msg: 'Delayed 45 min — weather in Chicago. New departure: 2:55 PM.',
    time: '11:32 AM',
    type: 'delay',
  },
  {
    id: 2,
    flight: 'AL-1390',
    msg: 'Gate changed to C11 (was C8).',
    time: '11:45 AM',
    type: 'gate',
  },
  {
    id: 3,
    flight: 'AL-2847',
    msg: 'Boarding starts in 30 min at Gate B22.',
    time: '7:58 AM',
    type: 'info',
  },
  {
    id: 4,
    flight: 'AL-5510',
    msg: 'Connection at risk — monitoring rebooking options.',
    time: '12:01 PM',
    type: 'warning',
  },
];

export const CREW_SCHEDULE = [
  {
    name: 'Capt. R. Williams',
    role: 'Pilot',
    flights: ['AL-2847', 'AL-5510'],
    hours: 6.5,
    status: 'Active',
    statusType: 'success',
  },
  {
    name: 'FO A. Martinez',
    role: 'First Officer',
    flights: ['AL-2847', 'AL-5510'],
    hours: 6.5,
    status: 'Active',
    statusType: 'success',
  },
  {
    name: 'J. Thompson',
    role: 'Lead FA',
    flights: ['AL-2847', 'AL-1390'],
    hours: 9.0,
    status: 'Near Limit',
    statusType: 'danger',
  },
  {
    name: 'R. Okafor',
    role: 'Flight Attendant',
    flights: ['AL-1390'],
    hours: 4.25,
    status: 'Active',
    statusType: 'success',
  },
  {
    name: 'M. Singh',
    role: 'Flight Attendant',
    flights: ['AL-2847'],
    hours: 5.25,
    status: 'Active',
    statusType: 'success',
  },
  {
    name: 'L. Park',
    role: 'Pilot (Reserve)',
    flights: [],
    hours: 0,
    status: 'Standby',
    statusType: 'warning',
  },
];

export const REBOOK_OPTIONS = [
  {
    id: 'AL-1455',
    depart: '10:20 PM',
    arrive: '1:30 AM+1',
    seats: 8,
    price: 'No extra cost',
    recommended: true,
  },
  {
    id: 'AL-1392',
    depart: '6:00 AM (next day)',
    arrive: '9:10 AM',
    seats: 23,
    price: 'No extra cost',
    recommended: false,
  },
  {
    id: 'AL-1410',
    depart: '8:30 AM (next day)',
    arrive: '12:40 PM (1 stop)',
    seats: 14,
    price: 'No extra cost',
    recommended: false,
  },
];

export const CHAT_RESPONSES = {
  greeting:
    "Hey Sarah! I'm your AeroLink assistant. I can plan trips, check on delays, rebook flights, or answer anything travel-related. What sounds good?",
  trip: `Based on your travel history, here's a personalized Cancún itinerary:\n\n✈️ Apr 18 — JFK → CUN direct (3h 50m)\n🏖 Apr 18-20 — Beachside resort\n🏛 Apr 21 — Chichén Itzá day trip\n🍽 Apr 22 — Downtown food tour + cenote visit\n✈️ Apr 23 — CUN → JFK\n\nEstimated total: $1,240\nYour points cover $380 of that.\n\nWant me to book this?`,
  delay:
    'AL-1390 is delayed 45 min (Chicago weather). Your ORD→BOS connection is tight — I found 3 alternatives. Best option: AL-1455 at 10:20 PM tonight, no extra charge. Want me to rebook?',
  points:
    "You have 47,820 points (Gold tier). That's $380 toward flights or upgrades. You're only 2,180 points from Platinum — one more round trip gets you there!",
  fallback:
    'Let me look into that for you! Anything else I can help with in the meantime?',
};
