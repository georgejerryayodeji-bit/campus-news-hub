import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Campus News Hub | FUOYE",
  description:
    "Your Campus. Your Stories. Your Voice. Campus news, education updates and student affairs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
