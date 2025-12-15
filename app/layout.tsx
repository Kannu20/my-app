import "./globals.css";

export const metadata = {
  title: "Zod Registration",
  description: "User Registration with Zod Validation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          <header className="header">
            <h1>Zod Validation Demo</h1>
          </header>

          <main className="main-content">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
