const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-serif text-lg font-bold text-foreground">
            Jahid<span className="text-primary">.</span>
          </div>

          <p className="text-sm text-muted-foreground text-center">
            © {currentYear} MD Zanea Alam Jahid. All rights reserved.
          </p>

          <p className="text-sm text-muted-foreground">
            Built with React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
