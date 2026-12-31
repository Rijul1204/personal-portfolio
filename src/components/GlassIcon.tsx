/** Icons of glass: white above, light blue below. They need <GlassLight /> once on the page. */
const icons = {
  email: (
    <>
      <rect x="2" y="4.5" width="20" height="15" rx="3" fill="url(#glass)" stroke="url(#ice)" strokeWidth="1.5" />
      <path d="M3 7l7.6 6a2.3 2.3 0 0 0 2.8 0L21 7" fill="none" stroke="url(#ice)" strokeWidth="1.7" strokeLinecap="round" />
    </>
  ),
  linkedin: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="4.5" fill="url(#glass)" stroke="url(#ice)" strokeWidth="1.5" />
      <circle cx="7.3" cy="7.2" r="1.5" />
      <rect x="6" y="10" width="2.6" height="7.8" rx=".5" />
      <path d="M10.6 10h2.5v1.1c.5-.8 1.4-1.3 2.6-1.3 2.1 0 3 1.3 3 3.5v4.5h-2.6v-4c0-1.1-.4-1.7-1.3-1.7-1 0-1.6.7-1.6 1.9v3.8h-2.6z" />
    </>
  ),
  github: <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />,
  x: (
    <path
      transform="translate(2 2) scale(.83)"
      d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"
    />
  ),
  ai: (
    <g fill="none" stroke="url(#ice)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.5l2 6.3 6.3 2-6.3 2-2 6.3-2-6.3-6.3-2 6.3-2z" fill="url(#glass)" />
      <path d="M19 16.5v5M16.5 19h5" />
    </g>
  ),
  code: (
    <g fill="none" stroke="url(#ice)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3.5" width="20" height="17" rx="3" fill="url(#glass)" />
      <path d="M9.5 9L6.5 12l3 3M14.5 9l3 3-3 3" />
    </g>
  ),
  layers: (
    <g fill="none" stroke="url(#ice)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l9.5 5L12 13 2.5 8z" fill="url(#glass)" />
      <path d="M3 12.3l9 4.7 9-4.7M3 16.5l9 4.7 9-4.7" />
    </g>
  ),
  rocket: (
    <g fill="none" stroke="url(#ice)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.3c4 3 5 7 4.5 12h-9c-.5-5 .5-9 4.5-12z" fill="url(#glass)" />
      <circle cx="12" cy="8.7" r="1.7" />
      <path d="M7.3 11L4 15.5l3.7-.6M16.7 11L20 15.5l-3.7-.6M10 18v2.5M14 18v2.5M12 18.5v3.3" />
    </g>
  ),
  people: (
    <g fill="none" stroke="url(#ice)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="3.5" fill="url(#glass)" />
      <path d="M5.5 20c0-4 2.7-6.5 6.5-6.5s6.5 2.5 6.5 6.5z" fill="url(#glass)" />
      <path d="M4.5 6.5a2.5 2.5 0 0 0 0 4.5M19.5 6.5a2.5 2.5 0 0 1 0 4.5M1.5 17c.2-1.8 1-3 2.2-3.7M22.5 17c-.2-1.8-1-3-2.2-3.7" />
    </g>
  ),
};
export type IconName = keyof typeof icons;

export function GlassIcon({ name }: { name: IconName }) {
  return <svg className="icon" viewBox="0 0 24 24" fill="url(#ice)" aria-hidden="true">{icons[name]}</svg>;
}

/** The two colour gradients of the icons. */
export function GlassLight() {
  return (
    <svg className="hidden" aria-hidden="true">
      <linearGradient id="ice" x2=".5" y2="1">
        <stop stopColor="#fff" />
        <stop offset=".5" stopColor="#c9f4ff" />
        <stop offset="1" stopColor="#5fd0f0" />
      </linearGradient>
      <linearGradient id="glass" x2="0" y2="1">
        <stop stopColor="#fff" stopOpacity=".55" />
        <stop offset="1" stopColor="#7fdcff" stopOpacity=".12" />
      </linearGradient>
    </svg>
  );
}
