import type { Metadata } from "html-head" // ya jo bhi aap ka layout setup hai
import "./globals.css";
import { EmployeeProvider } from "@/context/EmployeeContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <EmployeeProvider>
          {children}
        </EmployeeProvider>
      </body>
    </html>
  );
}