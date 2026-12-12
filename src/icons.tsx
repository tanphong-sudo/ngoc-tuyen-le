const shapes = {
  moon:<path d="M20.8 14A9.1 9.1 0 0 1 10 3.2 9.1 9.1 0 1 0 20.8 14Z"/>,
  sun:<><circle cx="12" cy="12" r="4"/><path d="M12 1.8v2.3M12 19.9v2.3M1.8 12h2.3m15.8 0h2.3M4.8 4.8l1.6 1.6m11.2 11.2 1.6 1.6M4.8 19.2l1.6-1.6M17.6 6.4l1.6-1.6"/></>,
  school:<><path d="m2 9 10-5 10 5-10 5-10-5Z M6 11v5q6 5 12 0v-5 M22 9v7"/></>,
  award:<><circle cx="12" cy="9" r="6.5"/><path d="M8 14.3 6 22l6-3 6 3-2-7.7"/></>,
  tools:<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>,
  pause:<path d="M8 5v14m8-14v14" stroke-width="3.4"/>,
  play:<path d="M7 4.5 19 12 7 19.5Z" fill="currentColor" stroke-width="1.25"/>,
  chevron:<path d="m5 9 7 7 7-7"/>,
  expand:<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>,
  upRight: <path d="M5 19 19 5M6 5h13v13"/>,
  down: <path d="M12 3v17m-7-7 7 7 7-7"/>,
  up: <path d="M12 21V4m-7 7 7-7 7 7"/>,
  left: <path d="M21 12H3m8-8-8 8 8 8"/>,
  right: <path d="M3 12h18M13 4l8 8-8 8"/>,
  download: <path d="M4 16v3a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-3M12 2v13m-5-5 5 5 5-5"/>,
  mail:<><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m3 6 8 6a1.7 1.7 0 0 0 2 0l8-6"/></>,
  copy: <><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M15 6V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2"/></>,
  globe: <><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.6" ry="10"/><path d="M2 12h20M4 6.5q8 4 16 0M4 17.5q8-4 16 0"/></>,
  pin:<><path d="M20 10q0 5-8 12-8-7-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></>,
  github:<path fill="currentColor" stroke="none" d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.15c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.19 1.78 1.19 1.03 1.78 2.71 1.27 3.37.97.11-.75.41-1.27.74-1.56-2.57-.29-5.28-1.29-5.28-5.73 0-1.26.45-2.3 1.19-3.11-.12-.3-.51-1.48.12-3.07 0 0 .97-.32 3.19 1.19a11 11 0 0 1 5.8 0C17.14 5.18 18.1 5.5 18.1 5.5c.63 1.59.23 2.77.11 3.07.74.81 1.19 1.85 1.19 3.11 0 4.45-2.71 5.43-5.3 5.72.42.36.79 1.07.79 2.16v3.18c0 .31.21.66.8.55A11.6 11.6 0 0 0 12 .7Z"/>,
  linkedin:<path fill="currentColor" fill-rule="evenodd" stroke="none" d="M3 1.5h18q1.5 0 1.5 1.5v18q0 1.5-1.5 1.5H3q-1.5 0-1.5-1.5V3q0-1.5 1.5-1.5ZM5 9.5h3v10H5Zm1.5-5.1a1.78 1.78 0 1 0 0 3.56 1.78 1.78 0 0 0 0-3.56Zm3.65 5.1v10h3.08v-5q0-2.6 1.95-2.6 1.75 0 1.75 2.5v5.1h3.07v-5.7q0-4.6-3.68-4.6-2.1 0-3.2 1.75V9.5Z"/>,
  plus:<path d="M4 12h16M12 4v16"/>,
  check:<path d="m4 12 5 5L20 6"/>,
  menu:<path d="M2 8h20M2 16h20"/>,
  close:<path d="M4 4l16 16M20 4 4 20"/>
}
export function Icon({name, size=18}:{name:keyof typeof shapes, size?:number}) {
  return <svg viewBox="0 0 24 24" width={size} height={size} class={'icon i-'+name} aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{shapes[name]}</svg>
}
