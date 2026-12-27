export const vehicle = {
  name: 'My Model Y',
  plate: '23 / 71940',
  batteryPct: 62,
  rangeKm: 301,
  connector: 'NACS',
}

// Default home address, set during registration. Personalizes the Home
// header and gives "nearest charger" a real point of reference instead of
// an unexplained device location.
export const profile = {
  homeAddress: 'Al-Abdali Boulevard, Amman',
}

// EV brands actually sold/available in the Jordanian market
export const carBrands = [
  'Hyundai', 'Kia', 'Nissan', 'MG', 'BYD', 'JAC', 'Changan', 'Renault',
  'Chevrolet', 'Tesla', 'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen',
  'Volvo', 'Porsche',
]

// Short monogram shown on each brand's selection card — not the brands'
// actual logo artwork (we have no licensed asset source for those), just a
// recognizable abbreviation so the card reads as brand-specific at a glance.
export const carBrandMonograms = {
  Hyundai: 'HY',
  Kia: 'KIA',
  Nissan: 'NI',
  MG: 'MG',
  BYD: 'BYD',
  JAC: 'JAC',
  Changan: 'CA',
  Renault: 'RE',
  Chevrolet: 'CHV',
  Tesla: 'TE',
  BMW: 'BMW',
  'Mercedes-Benz': 'MB',
  Audi: 'AU',
  Volkswagen: 'VW',
  Volvo: 'VOL',
  Porsche: 'PO',
}

// EV model lineup sold under each brand — shown once the brand is picked,
// so the user selects their actual car rather than a generic body type.
export const carModelsByBrand = {
  Hyundai: ['Kona Electric', 'Ioniq 5', 'Ioniq 6'],
  Kia: ['Niro EV', 'EV6', 'Soul EV'],
  Nissan: ['Leaf', 'Ariya'],
  MG: ['MG4', 'ZS EV', 'MG5'],
  BYD: ['Seagull', 'Dolphin', 'Atto 3', 'Seal', 'Han', 'Tang', 'Song Plus', 'Yuan Plus'],
  JAC: ['e-JS1', 'JS4 EV', 'JS6 EV', 'iEV7S'],
  Changan: ['Lumin', 'Benben E-Star', 'UNI-K EV'],
  Renault: ['Zoe', 'Megane E-Tech', 'Kangoo E-Tech'],
  Chevrolet: ['Bolt EV', 'Bolt EUV'],
  Tesla: ['Model 3', 'Model Y', 'Model S', 'Model X'],
  BMW: ['i4', 'iX1', 'iX', 'i7'],
  'Mercedes-Benz': ['EQA', 'EQB', 'EQC', 'EQS'],
  Audi: ['Q4 e-tron', 'e-tron', 'e-tron GT'],
  Volkswagen: ['ID.3', 'ID.4', 'ID.5'],
  Volvo: ['EX30', 'XC40 Recharge', 'C40 Recharge'],
  Porsche: ['Taycan', 'Macan Electric'],
}

export const chargerTypes = ['NACS', 'CCS', 'CHAdeMO']

export const stations = [
  {
    id: 'st-1',
    name: 'Abdali Boulevard Supercharge',
    address: 'Al-Abdali Boulevard, Amman',
    distanceKm: 1.0,
    connectors: ['NACS', 'CCS'],
    priceKwh: 0.065,
    occupied: 5,
    total: 8,
    etaFreeMin: 6,
  },
  {
    id: 'st-2',
    name: 'Swefieh Village Charge Hub',
    address: 'Wadi Saqra St, Swefieh, Amman',
    distanceKm: 1.9,
    connectors: ['CCS', 'CHAdeMO'],
    priceKwh: 0.058,
    occupied: 2,
    total: 12,
    etaFreeMin: 0,
  },
  {
    id: 'st-3',
    name: 'Abdoun Circle EV Park',
    address: 'Abdoun Circle, Amman',
    distanceKm: 2.9,
    connectors: ['NACS'],
    priceKwh: 0.072,
    occupied: 4,
    total: 4,
    etaFreeMin: 22,
  },
  {
    id: 'st-4',
    name: 'City Mall Fast Charge',
    address: 'Zahran St, Amman',
    distanceKm: 3.9,
    connectors: ['CCS', 'NACS'],
    priceKwh: 0.061,
    occupied: 1,
    total: 6,
    etaFreeMin: 0,
  },
]

export const timeSlots = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM']

export const vehicles = [
  { id: 'v-1', name: 'My Model Y', plate: '23 / 71940', connector: 'NACS', color: 'Pearl White' },
  { id: 'v-2', name: 'Weekend Bolt', plate: '19 / 50284', connector: 'CCS', color: 'Slate Blue' },
]

export const paymentMethods = [
  { id: 'pm-1', brand: 'Visa', last4: '4821', expiry: '09/28', primary: true },
  { id: 'pm-2', brand: 'Mastercard', last4: '2290', expiry: '02/27', primary: false },
]

export const chargingHistory = [
  { id: 'rc-1', station: 'Abdali Boulevard Supercharge', date: 'Aug 18, 2026', kwh: 42.6, cost: 2.769, mins: 38 },
  { id: 'rc-2', station: 'Swefieh Village Charge Hub', date: 'Aug 14, 2026', kwh: 31.2, cost: 1.81, mins: 29 },
  { id: 'rc-3', station: 'City Mall Fast Charge', date: 'Aug 9, 2026', kwh: 55.0, cost: 3.355, mins: 44 },
]

export const notifications = [
  { id: 'nt-1', kind: 'charging', title: 'Charging complete', body: 'Abdali Boulevard Supercharge — 42.6 kWh delivered, JD 2.769 charged.', when: '2h ago', unread: true },
  { id: 'nt-3', kind: 'charging', title: 'Slot available', body: 'A connector just opened up at Abdoun Circle EV Park.', when: 'Yesterday', unread: false },
]

export const chargingSuggestion = {
  windowLabel: '11:00 PM – 2:00 AM',
  rateKwh: 0.034,
  savingsPct: 57,
  targetPct: 80,
}

export const weeklyStats = {
  kwh: 86.4,
  cost: 5.616,
  sessions: 4,
  // Mon → Sun, kWh per day
  dailyKwh: [8, 14, 0, 22, 6, 18, 18.4],
}

export const activeSession = {
  station: 'Abdali Boulevard Supercharge',
  connector: 'NACS',
  priceKwh: 0.065,
  startBatteryPct: 41,
  targetBatteryPct: 90,
}
