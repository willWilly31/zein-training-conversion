import logo from "@/assets/logo.png";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img src={logo} alt="LPK Zein Training Center" className="h-8" />
          <span className="text-sm text-muted-foreground">© 2026 LPK Zein Training Center</span>
        </div>
        <p className="text-sm text-muted-foreground">Pelatihan Teknisi HP Profesional</p>
      </div>
    </footer>
  );
}
