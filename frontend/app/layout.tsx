import "../styles/globals.css";

export const metadata = {
  title: "Unit Management Dashboard",
  description: "Bobobox — Capsules & Cabins",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container py-8">
          <header className="mb-6">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">Unit Management Dashboard</h1>
            <p className="text-slate-600">Bobobox — Capsules &amp; Cabins</p>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
