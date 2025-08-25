export const fetcher = async (url: string) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export const formatCurrency = (amount: number, locale: string = 'en-US', currency: string = 'USD') => {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
};

export const classNames = (...classes: string[]) => {
  return classes.filter(Boolean).join(' ');
};