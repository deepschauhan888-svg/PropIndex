export function SiteFooter() {
  return (
    <footer id="method" className="border-t border-border px-6 py-16">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-xl text-bone">Aura</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-silver">
            Built on Magicbricks Research&rsquo;s PropIndex. Every figure traces
            back to a documented methodology — ask, and we&rsquo;ll show our work.
          </p>
        </div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-silver/60">
          © {new Date().getFullYear()} Magicbricks Research
        </p>
      </div>
    </footer>
  );
}
