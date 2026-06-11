import Navbar from "@/components/dashboard/Navbar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Panel | Dashboard",
  description: "Dashboard",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
