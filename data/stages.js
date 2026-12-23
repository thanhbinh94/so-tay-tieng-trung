// "Theo chặng": which scenarios matter at which stage of the trip. No dates, no hotel names.
export default [
  { id: 'arrive', title: 'Ngày bay đến', icon: '✈️', scenarios: ['flight', 'airport-checkin', 'airport-gate', 'immigration', 'airport-arrival-card', 'luggage', 'airport-transfer', 'airport-to-city', 'hotel', 'hotel-checkin', 'hotel-deposit', 'pay'] },
  { id: 'train', title: 'Ngày đi tàu', icon: '🚄', scenarios: ['train', 'train-enter-station', 'train-buy-ticket', 'train-find-gate', 'train-seat-taken', 'train-onboard', 'train-get-off', 'train-luggage-storage', 'train-exit', 'hotel', 'train-sold-out', 'train-delayed'] },
  { id: 'kmcity', title: 'Một ngày ở Côn Minh', icon: '🌸', scenarios: ['ride-metro', 'airport-to-city', 'ask-directions', 'ride-didi-pickup', 'ride-show-address', 'food-order', 'food-qr-order', 'shop-price', 'shop-bargain', 'pay-scan', 'ask-toilet', 'sos-separated'] },
  { id: 'shilin', title: 'Ngày đi Thạch Lâm', icon: '🪨', scenarios: ['train-buy-ticket', 'train-enter-station', 'train-get-off', 'sight-shilin', 'sight-buy-ticket', 'sight-shuttle', 'sight-last-shuttle', 'train-delayed', 'ask-toilet', 'sos-separated'] },
  { id: 'oldtown', title: 'Trong phố cổ', icon: '🏮', scenarios: ['oldtown', 'hotel-cannot-find', 'ask-directions', 'ask-lost', 'food-qr-order', 'food-no-spicy', 'shop-bargain', 'shop-tea-souvenir', 'pay-scan', 'hotel-cold-room'] },
  { id: 'mountain', title: 'Ngày lên núi tuyết', icon: '🏔️', scenarios: ['cablecar', 'altitude', 'sight-booked-online', 'sight-rent-gear', 'sight-shuttle', 'sight-closed-weather', 'sight-locker', 'health-motion-sick', 'shop-warm-clothes', 'sos-separated', 'health-frostbite', 'sight-last-shuttle'] },
  { id: 'leave', title: 'Ngày về', icon: '🛫', scenarios: ['hotel-checkout', 'hotel-late-checkout', 'ride-didi-pickup', 'airport-checkin', 'airport-overweight', 'airport-security', 'airport-gate', 'flight', 'shop-pack', 'pay-exchange', 'airport-checkin-closed'] },
  { id: 'always', title: 'Mọi lúc', icon: '⭐', scenarios: ['passport', 'sick', 'pay', 'ride', 'food', 'phone', 'hotel', 'ask-toilet', 'sos-lost-wallet', 'sos-ambulance', 'phone-wifi', 'ask-write-down'] },
];
