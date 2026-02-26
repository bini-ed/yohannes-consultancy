const Footer = () => {
  return (
    <footer className="bg-navy-deep border-t border-gold/10 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-serif text-xl font-bold text-primary-foreground tracking-tight">
            Yohannes<span className="text-gradient-gold"> Consulting</span>
          </div>
          <div className="flex items-center gap-8">
            {["Services", "About", "Industries", "Contact"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm text-primary-foreground/50 hover:text-gold transition-colors uppercase tracking-wider"
              >
                {link}
              </a>
            ))}
          </div>
          <p className="text-primary-foreground/30 text-sm">
            © 2026 Yohannes Consulting. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
