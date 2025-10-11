import Link from "next/link";
import { Button } from "../ui/button";
import { createClient } from "@/lib/supabase/server";
import { LogOut } from "lucide-react";
import { LogoutButton } from "./logout-button";

export async function AuthButton() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return user ? (
    <div className="flex items-center gap-3">
      {/* ড্যাশবোর্ড বাটন */}
      <Button
        asChild
        variant="secondary"
        size="sm"
      >
        <Link href="/app">ড্যাশবোর্ড</Link>
      </Button>

      {/* লগআউট বাটন - আইকন + টেক্সট */}
      <LogoutButton>
        <Button
          size="sm"
          variant="outline"
          className="flex items-center gap-1 border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>লগআউট</span>
        </Button>
      </LogoutButton>

    </div>
  ) : (
    <div className="flex items-center gap-2">
      {/* সাইন ইন বাটন */}
      <Button
        asChild
        variant="ghost"
        size="sm"
        className="text-green-600 hover:bg-green-200 hover:text-green-700 transition-colors"
      >
        <Link href="/auth/login">সাইন ইন</Link>
      </Button>

      {/* সাইন আপ বাটন */}
      <Button
        asChild
        variant="secondary"
        size="sm"
        className="bg-green-600 text-white hover:bg-green-700 transition-colors"
      >
        <Link href="/auth/sign-up">নিবন্ধন করুন</Link>
      </Button>
    </div>
  );
}
