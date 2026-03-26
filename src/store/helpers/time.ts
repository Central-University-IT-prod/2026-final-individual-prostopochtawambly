function whatTimeLeft(timerEndsWhen: number) {
  return Math.max(0, Math.ceil((timerEndsWhen - Date.now()) / 1000));
}
export { whatTimeLeft };