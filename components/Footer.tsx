"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import Image from "next/image";
import rlogo from "../public/logos/royal-logo.png"

export function Footer() {
  const currentYear = new Date().getFullYear();

  // এখানে তোমার ক্লায়েন্ট বা পার্টনারদের লোগো এবং নাম যোগ করো
  // const partners = [
  //   {
  //     name: "AWS",
  //     logo: "/logos/Amazon-Web-Services-AWS-Logo-700x394.webp",
  //     url: "https://companya.com"
  //   },
  //   {
  //     name: "Supabase",
  //     logo: "/logos/supabase-icon.webp",
  //     url: "https://companyb.com"
  //   },
  //   {
  //     name: "Suborno.Dev",
  //     logo: "https://www.suborno.dev/favicon.ico",
  //     url: "https://companyc.com"
  //   }
  //   // আরও চাইলে যোগ করো
  // ];

  return (
    <footer id="main-footer" className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* যোগাযোগ */}
          <div>
            <h3 className="text-lg font-semibold mb-4">যোগাযোগ</h3>
            <p>শংকরবাটী হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসা, রাজশাহী, বাংলাদেশ</p>
            <p>ফোন: +৮৮০ ১২৩৪৫৬৭৮৯০</p>
            <p>ইমেইল: info@harimohon.edu.bd</p>
          </div>

          {/* দ্রুত লিঙ্ক */}
          <div>
            <h3 className="text-lg font-semibold mb-4">দ্রুত লিঙ্ক</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="hover:text-green-400">
                  আমাদের সম্পর্কে
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-green-400">
                  ভর্তি তথ্য
                </Link>
              </li>
              <li>
                <Link href="/academics" className="hover:text-green-400">
                  একাডেমিক তথ্য
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-green-400">
                  যোগাযোগ
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-green-400">
                  ইভেন্টসমূহ
                </Link>
              </li>
            </ul>
          </div>

          {/* সামাজিক মাধ্যম */}
          <div>
            <h3 className="text-lg font-semibold mb-4">সামাজিক মাধ্যম</h3>
            <div className="flex space-x-4">
              <Link href="https://www.facebook.com/profile.php?id=100063613943809&sk" target="_blank" rel="noopener noreferrer" className="hover:text-green-400">
                <Facebook />
              </Link>
              <Link href="/" target="_blank" rel="noopener noreferrer" className="hover:text-green-400">
                <Twitter />
              </Link>
              <Link href="/" target="_blank" rel="noopener noreferrer" className="hover:text-green-400">
                <Instagram />
              </Link>
              <Link href="/" target="_blank" rel="noopener noreferrer" className="hover:text-green-400">
                <Linkedin />
              </Link>
            </div>
          </div>
        </div>

        {/* পার্টনার লোগো সেকশন */}
        {/* <div className="mt-12 border-t border-gray-800 pt-8">
          <h4 className="text-white text-center text-lg font-semibold mb-6">আমাদের অংশীদার</h4>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {partners.map((partner) => (
              <Link
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
                aria-label={partner.name}
              >
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  width={100}
                  height={32}
                  className="object-contain grayscale hover:grayscale-0 transition duration-300 max-h-10 md:max-h-12"
                />
              </Link>
            ))}
          </div>
        </div> */}


        {/*opyright and developed by */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p>&copy; {currentYear} শংকরবাটী হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসা। সর্বস্বত্ব সংরক্ষিত।</p>
          <p className="mt-2 text-sm text-gray-400 flex items-center justify-center gap-2">
            Developed by{" "}
            <a
              href="https://royalitbd.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-400 inline-flex items-center gap-2"
            >
              <Image
                src={rlogo}
                alt="Suborno.Dev"
                width={80}
                height={24}
                className="h-6 w-auto"
              />
              Royal it
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
