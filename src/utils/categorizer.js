const categoryKeywords = {
  Food: ['pizza', 'burger', 'restaurant', 'mcdonalds', 'swiggy', 'zomato', 'grocery', 'dinner', 'lunch', 'breakfast', 'coffee', 'starbucks', 'maggi'],
  Travel: ['uber', 'ola', 'auto', 'metro', 'bus', 'train', 'flight', 'fuel', 'petrol', 'diesel', 'parking', 'rapido'],
  Shopping: ['amazon', 'flipkart', 'myntra', 'clothes', 'shoes', 'electronics', 'gadget', 'mall', 'zara', 'h&m'],
  Bills: ['rent', 'electricity', 'water', 'gas', 'recharge', 'wifi', 'internet', 'subscription', 'netflix', 'spotify'],
  Health: ['hospital', 'medicine', 'pharmacy', 'doctor', 'checkup', 'gym', 'fitness'],
};

export const detectCategory = (text) => {
  const lowerText = text.toLowerCase();
  for (const [category, keywords] of Object.entries(categoryKeywords)) {
    if (keywords.some(keyword => lowerText.includes(keyword))) {
      return category;
    }
  }
  return 'Other';
};

export const categoryIcons = {
  Food: '🍔',
  Travel: '🚗',
  Shopping: '🛒',
  Bills: '📄',
  Health: '🏥',
  Other: '📦',
  Income: '💰'
};
