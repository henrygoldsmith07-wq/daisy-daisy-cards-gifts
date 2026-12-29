'use strict';
/* Published opening hours → a plain-language status for the hero line.
   The hours below are the ones in the page's own table (index.html):
   Monday–Friday 09:00–17:00, Saturday 09:00–16:00, Sunday closed.
   Pure and DOM-free so it can be checked in Node. */
(function (global) {
  const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const DAY_INDEX = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 };
  const HOURS = { 0: null, 1: [540, 1020], 2: [540, 1020], 3: [540, 1020], 4: [540, 1020], 5: [540, 1020], 6: [540, 960] };

  function clock(minutes) {
    return String(Math.floor(minutes / 60)).padStart(2, '0') + ':' + String(minutes % 60).padStart(2, '0');
  }

  function localParts(now) {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
    const parts = {};
    for (const p of fmt.formatToParts(now)) parts[p.type] = p.value;
    return { day: DAY_INDEX[parts.weekday], minutes: (Number(parts.hour) % 24) * 60 + Number(parts.minute) };
  }

  function status(now) {
    const { day, minutes } = localParts(now || new Date());
    const today = HOURS[day];
    if (today && minutes >= today[0] && minutes < today[1]) {
      return { open: true, day, text: 'Open now · closes ' + clock(today[1]) };
    }
    for (let ahead = 0; ahead <= 7; ahead++) {
      const index = (day + ahead) % 7;
      const hours = HOURS[index];
      if (!hours) continue;
      if (ahead === 0) {
        if (minutes < hours[0]) return { open: false, day, text: 'Closed · opens ' + clock(hours[0]) + ' today' };
        continue;
      }
      return { open: false, day, text: 'Closed · opens ' + (ahead === 1 ? 'tomorrow' : DAY_NAMES[index]) + ' at ' + clock(hours[0]) };
    }
    return { open: false, day, text: 'Closed' };
  }

  global.DDShopStatus = status;
})(typeof window !== 'undefined' ? window : globalThis);
