export function calculateDueDate(borrowedAt = new Date()) {
  const days = Number(process.env.BORROW_DURATION_DAYS || 14);
  const dueDate = new Date(borrowedAt);
  dueDate.setDate(dueDate.getDate() + days);
  return dueDate;
}
