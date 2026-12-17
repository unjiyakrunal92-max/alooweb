// The checklist follows Indian Standard Time. Listing sites set their own cooldowns.
export function voteDay(time = Date.now()) {
  const local = time + 330 * 60000;
  const day = Math.floor(local / 86400000);
  return { day, seconds: Math.ceil(((day + 1) * 86400000 - local) / 1000) };
}
