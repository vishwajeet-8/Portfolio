import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html>
      <body>
        <h1>Navbar</h1>
        {children}
      </body>
    </html>
  );
}
