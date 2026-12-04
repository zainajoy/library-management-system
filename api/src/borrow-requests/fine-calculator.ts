
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay: number,
): number {
  if (ratePerDay < 0) {
    throw new Error('Rate per day cannot be negative.');
  }

  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const dueTime = dueDate.getTime();
  const returnTime = returnDate.getTime();

  if (returnTime <= dueTime) {
    return 0;
  }

  const millisecondsLate = returnTime - dueTime;

  const daysLate = Math.ceil(
    millisecondsLate / millisecondsPerDay,
  );

  return Number((daysLate * ratePerDay).toFixed(2));
}
