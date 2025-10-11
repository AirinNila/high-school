// app/dashboard/page.tsx (for App Router) OR pages/dashboard.tsx (for Pages Router)
"use client";

import Link from "next/link";
import { Construction } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center border border-gray-200">
        <Construction className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Under Construction</h1>
        <p className="text-gray-600 mb-6">
          The dashboard is currently under development. Please check back later.
        </p>
        <Link
          href="/"
          className="inline-block bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-2 px-4 rounded-full transition duration-300"
        >
          Go Back to Home
        </Link>
       
      </div>
    </div>
  );
}
