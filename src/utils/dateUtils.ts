export const formatDate = (date: string | Date): string => {
  if (typeof date === 'string') {
    const [year, month, day] = date.split('T')[0].split('-');
    const monthNames = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
    return `${parseInt(day)} ${monthNames[parseInt(month) - 1]} ${year}`;
  }

  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('es-PE', {
    style: 'currency',
    currency: 'PEN',
    minimumFractionDigits: 2
  }).format(amount);
};

export const getMonthName = (month: number): string => {
  const months = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  return months[month - 1];
};

export const getCurrentMonth = (): number => new Date().getMonth() + 1;
export const getCurrentYear = (): number => new Date().getFullYear();

export const getMonthYearString = (month: number, year: number): string => {
  return `${getMonthName(month)} ${year}`;
};

export const getDaysInMonth = (month: number, year: number): number => {
  return new Date(year, month, 0).getDate();
};

export const getMonthDateRange = (month: number, year: number) => {
  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 0);
  return {
    start: startDate.toISOString().split('T')[0],
    end: endDate.toISOString().split('T')[0]
  };
};

export const getMonthsArray = (count: number = 6): Array<{month: number, year: number, label: string}> => {
  const result = [];
  const today = new Date();

  for (let i = count - 1; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
    result.push({
      month: date.getMonth() + 1,
      year: date.getFullYear(),
      label: getMonthName(date.getMonth() + 1)
    });
  }

  return result;
};
