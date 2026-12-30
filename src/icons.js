const paths = {
  heart: '<path d="M12 20s-8-4.9-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6.100-8 11-8 11Z"/>',
  people: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0M16 5.2a3.2 3.2 0 0 1 0 5.9M18 14.5a6 6 0 0 1 3 5.500"/>',
  hand: '<path d="M3 15l4-3h5a2 2 0 0 1 0 4H9m4 0 6-3a1.8 1.8 0 0 1 2 3l-7 4H7l-4-2"/><path d="M13 9s-3.500-2-3.500-4.300A1.900 1.900 0 0 1 13 3.600a1.900 1.900 0 0 1 3.500 1.100C16.500 7 13 9 13 9Z"/>',
  spark: '<path d="M12 3l2.200 6.800L21 12l-6.800 2.200L12 21l-2.200-6.800L3 12l6.800-2.200Z"/>',
  book: '<path d="M12 6c-2-1.500-5-2-9-1.500V19c4-.5 7 0 9 1.500 2-1.500 5-2 9-1.500V4.500C17 4 14 4.500 12 6Zm0 0v14"/>',
  pill: '<path d="M10.500 3.500a4.900 4.900 0 0 1 7 7l-7 7a4.900 4.900 0 0 1-7-7Zm-3.500 3.500 7 7"/>',
  bag: '<path d="M5 8h14l-1 12H6Zm4 0V6a3 3 0 0 1 6 0v2"/>',
  hospital: '<path d="M4 21V6l8-3 8 3v15M2 21h20M12 8v6m-3-3h6M10 21v-3h4v3"/>',
  file: '<path d="M6 3h8l4 4v14H6Zm8 0v4h4M9 12h6M9 16h6"/>',
  walk: '<circle cx="13" cy="4" r="1.800"/><path d="M10 21l2-6-2-3 1-5 3 3 3 1M11 7l-4 2-1 4m7 3 2 5"/>',
  car: '<path d="M4 16v-5l2-5h12l2 5v5Zm0-5h16M7 16v3m10-3v3M7.500 13.500h.01M16.500 13.500h.01"/>',
  home: '<path d="M3 11l9-7 9 7M5.500 9.500V20h13V9.500M10 20v-6h4v6"/>',
  phone: '<path d="M5 3h4l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/>',
  alert: '<path d="M12 3 2 20h20Zm0 7v4m0 3h.01"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6Zm-3.500 9 2.500 2.500 4.500-5"/>',
  lock: '<path d="M5 10h14v11H5Zm3 0V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  mail: '<path d="M3 5h18v14H3Zm0 1 9 7 9-7"/>',
  pin: '<path d="M12 21s-7-6-7-11.500a7 7 0 0 1 14 0C19 15 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>',
}

export const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`
