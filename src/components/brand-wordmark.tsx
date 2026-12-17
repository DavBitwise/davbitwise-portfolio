// Reuse the original d monogram as the first letter of one wordmark.
export function BrandWordmark() {
  return (
    <span className="brand-wordmark" aria-hidden="true">
      <svg className="brand-letter" viewBox="8 14 32 37" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M40 14v36h-7V46c-2 3-5 5-10 5-9 0-15-7-15-17s6-17 15-17c5 0 8 2 10 5v-8h7Zm-16 31c6 0 9-4 9-11s-3-11-9-11-9 4-9 11 3 11 9 11Z"/>
      </svg>
      <span className="brand-tail">avbitwise<span className="brand-period">.</span></span>
    </span>
  );
}
