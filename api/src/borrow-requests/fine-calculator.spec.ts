
import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  const dueDate = new Date('2026-12-01T10:00:00Z');
  const ratePerDay = 50;

  it('should return zero for an on-time return', () => {
    const returnDate = new Date('2026-12-01T10:00:00Z');

    expect(
      calculateFine(dueDate, returnDate, ratePerDay),
    ).toBe(0);
  });

  it('should calculate a fine for a late return', () => {
    const returnDate = new Date('2026-12-03T10:00:00Z');

    expect(
      calculateFine(dueDate, returnDate, ratePerDay),
    ).toBe(100);
  });
});
