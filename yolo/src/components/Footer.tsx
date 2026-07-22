export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} Yahia Zakaria. All rights reserved.
        </p>
        <p className="text-xs text-muted/60">
          Built with Next.js · Enterprise meets edgy
        </p>
      </div>
    </footer>
  );
}
