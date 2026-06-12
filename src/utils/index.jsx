// Existing utility functions
// ... keep existing code ...

// Currency formatting utility for Indian Rupees
export const formatIndianPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR'
  })?.format(price);
};

// Generic currency formatter (can be switched between currencies)
export const formatPrice = (price, currency = 'INR') => {
  const localeMap = {
    'INR': 'en-IN',
    'USD': 'en-US'
  };
  
  return new Intl.NumberFormat(localeMap[currency] || 'en-IN', {
    style: 'currency',
    currency: currency
  })?.format(price);
};