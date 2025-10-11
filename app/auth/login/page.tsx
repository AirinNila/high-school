import { LoginForm } from "@/components/login-form"
import Link from "next/link"
import Image from "next/image"
import { Metadata } from "next";
// import Logo from "@/components/others/Logo";

export const metadata:Metadata = {
  title: "Login",
};


export default function LoginPage() {
  const instituteName = "শংকরবাটী হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসা";
  const instituteSortName = "S.H.U.F.K.K.M";
  
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href="/" className="flex items-center gap-2 font-medium">
            <div className="flex items-center justify-center ">
              <Image
                src="/images/logo.png"
                alt="logo"
                width={44}
                height={44}
                className="rounded-full"
              />
            </div>
            <span className="hidden lg:flex">{instituteName}</span>
            <span className="lg:hidden">{instituteSortName}</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-xs">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="relative hidden bg-muted lg:block">
        <Image
          src="/images/school-image-1.webp"
          alt="Graph"
          fill
          className="object-cover dark:brightness-[0.3] dark:grayscale"
          priority
        />
      </div>
    </div>
  )
}
