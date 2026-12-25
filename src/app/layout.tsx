import "./globals.css";
export const metadata = {
  title: "Taskman — Operations",
  description: "Task and operations management",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
