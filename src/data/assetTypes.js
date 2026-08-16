// Common funded asset categories. The officer picks the one that matches the
// sanctioned purpose, which makes the photo step context-aware. Labels are
// bilingual ({ en, hi }) and resolved with the L() helper.
export const assetTypes = [
  { id: 'sewing', emoji: '🧵', label: { en: 'Sewing machine', hi: 'सिलाई मशीन' } },
  { id: 'cart', emoji: '🥬', label: { en: 'Vegetable cart', hi: 'सब्ज़ी ठेला' } },
  { id: 'livestock', emoji: '🐄', label: { en: 'Livestock', hi: 'पशुधन' } },
  { id: 'stall', emoji: '🍳', label: { en: 'Food stall', hi: 'खाद्य स्टॉल' } },
  { id: 'twowheeler', emoji: '🛵', label: { en: 'Two-wheeler', hi: 'दोपहिया' } },
  { id: 'other', emoji: '📦', label: { en: 'Other', hi: 'अन्य' } },
]
