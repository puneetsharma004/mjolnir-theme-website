export default function Footer() {
  return (
    <footer className="w-full py-12 flex flex-col items-center justify-center border-t border-brand-border bg-brand-bg relative z-10">
      <h3 className="font-cinzel text-2xl mb-4 text-brand-primary tracking-widest">NIDAVELLIR FORGE</h3>
      <p className="text-brand-secondary text-sm mb-8 tracking-wider">Forged in the heart of a dying star.</p>
      <div className="flex gap-6 text-xs text-brand-secondary">
        <a href="#" className="hover:text-brand-primary transition-colors">PRIVACY</a>
        <a href="#" className="hover:text-brand-primary transition-colors">TERMS</a>
        <a href="#" className="hover:text-brand-primary transition-colors">CREDITS</a>
      </div>
    </footer>
  );
}
