import { Suspense } from "react";
import { Toaster } from "react-hot-toast";
import AdminShell from "@/components/admin/AdminShell";
import Spinner from "@/components/ui/Spinner";

export default function AdminLayout({ children }) {
  return (
    <>
      <Suspense
        fallback={
          <div className="h-screen flex items-center justify-center bg-gray-50">
            <Spinner size="lg" />
          </div>
        }
      >
        <AdminShell>{children}</AdminShell>
      </Suspense>
      <Toaster position="top-right" />
    </>
  );
}