import { Hero } from "@/components/hero";
import { Stats } from "@/components/Stats";
import { About } from "@/components/About";
import { UpcomingEvents } from "@/components/UpcomingEvents";
import { StudentAchievements } from "@/components/StudentAchievements";
import { Notices } from "@/components/Notices";
import { Facilities } from "@/components/Facilities";
import { CampusLife } from "@/components/CampusLife";
import { Testimonials } from "@/components/Testimonials";
import { Memories } from "@/components/Memories";
import { Teachers } from "@/components/Teachers";

export default function Home() {
  return (
    <>
      <main className="bg-white">
        <Hero />
        <Stats />
        <About />
        <Notices />
        <UpcomingEvents />
        <Teachers />
        <StudentAchievements />
        <Facilities />
        <CampusLife />
        <Testimonials />
        <Memories />
        {/* 

        <div className="container mx-auto px-4 py-8 text-center">
          <h2 className="text-2xl font-bold mb-4">শিক্ষার্থী অ্যাকাউন্ট</h2>
          <p className="mb-4">আপনার শিক্ষার্থী প্রোফাইল দেখতে এবং আপডেট করতে লগইন করুন।</p>
          <Link href="/bn/login">
            <Button>শিক্ষার্থী লগইন</Button>
          </Link>
        </div> */}

      </main>
    </>
  );
}
