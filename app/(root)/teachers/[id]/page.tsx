import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Book, Award, Mail, Phone, Calendar, Facebook, Twitter, Linkedin } from 'lucide-react'
import { Metadata } from 'next'

interface Trainer {
  id: number
  name: string
  designation: string
  department: string
  image: string
  email: string
  phone: string
  joinDate: string
  education: string[]
  courses: string[]
  achievements: string[]
  publications: string[]
}

const getTrainerDetails = (id: number): Trainer | undefined => {
  const trainers: Trainer[] = [
    {
      id: 1,
      name: "মোঃ আব্দুল খালেক রহমানী",
      designation: "অধ্যক্ষ ",
      department: "সহীহ বুখারী, তিরমিযী ",
      image: "/placeholder.svg",
      email: "akhaleq430@gmail.com",
      phone: "+880 1718542830",
      joinDate: "0",
      education: [
        
        "দাওরায়ে হাদিস ও কামিল হাদিস"
      ],
      courses: [
        "ডেটা স্ট্রাকচার এন্ড অ্যালগরিদম",
        "ডেটাবেস ম্যানেজমেন্ট সিস্টেম",
        "আর্টিফিশিয়াল ইন্টেলিজেন্স"
      ],
      achievements: [
        "জাতীয় শিক্ষা পুরস্কার, ২০১৮",
        "সেরা গবেষণা পেপার, আন্তর্জাতিক কম্পিউটার সায়েন্স কনফারেন্স, ২০২০"
      ],
      publications: [
        "মেশিন লার্নিং এর মাধ্যমে বাংলা টেক্সট ক্লাসিফিকেশন, জার্নাল অফ কম্পিউটার সায়েন্স, ২০১৯",
        "IoT ডিভাইসের জন্য এফিসিয়েন্ট ডেটা প্রসেসিং অ্যালগরিদম, IEEE ট্রানজেকশন অন IoT, ২০২১"
      ]
    },
  ]
  return trainers.find(trainer => trainer.id === id)
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params
  const trainer = getTrainerDetails(parseInt(id))
  if (!trainer) {
    return {
      title: "Trainer Not Found - আমাদের প্রশিক্ষক",
      description: "Trainer profile not found."
    }
  }

  return {
    title: `${trainer.name} | প্রশিক্ষক প্রোফাইল`,
    description: `${trainer.name} - ${trainer.designation} (${trainer.department}). শিক্ষাগত যোগ্যতা, কোর্সসমূহ, অর্জন এবং প্রকাশনা সম্পর্কিত বিস্তারিত।`,
    openGraph: {
      title: `${trainer.name} | প্রশিক্ষক প্রোফাইল`,
      description: `Meet ${trainer.name}, ${trainer.designation} at ${trainer.department}. Discover education, courses, achievements & publications.`,
      images: [
        {
          url: trainer.image,
          width: 800,
          height: 800,
          alt: trainer.name
        }
      ],
      type: "profile"
    }
  }
}

export default async function TrainerPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const trainer = getTrainerDetails(parseInt(id))

  if (!trainer) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 pt-8">
      <main className="container mx-auto px-6 py-12 pt-24 max-w-5xl">
        <article className="bg-white rounded-lg shadow-lg overflow-hidden mb-12 border-4 border-[#00bd6d]">
          <section className="md:flex">
            <div className="md:flex-shrink-0">
              <Image
                src={trainer.image}
                alt={`Portrait of ${trainer.name}`}
                width={320}
                height={430}
                className="w-full h-72 object-cover md:h-full md:w-80"
                priority
              />
            </div>
            <div className="p-8 flex flex-col justify-center bg-white">
              <p className="uppercase tracking-wide text-sm font-semibold text-[#00bd6d] mb-1">
                {trainer.designation}
              </p>
              <h1 className="text-4xl font-extrabold text-gray-900 mb-2 leading-tight">
                {trainer.name}
              </h1>
              <p className="text-lg text-gray-800 mb-6 font-medium">{trainer.department}</p>
              <div className="flex space-x-6 text-[#00bd6d]" aria-label="Social media links">
                <a href="#" aria-label="Facebook Profile" className="hover:text-[#009e57] transition-colors" tabIndex={0}>
                  <Facebook className="w-7 h-7" />
                </a>
                <a href="#" aria-label="Twitter Profile" className="hover:text-[#009e57] transition-colors" tabIndex={0}>
                  <Twitter className="w-7 h-7" />
                </a>
                <a href="#" aria-label="LinkedIn Profile" className="hover:text-[#009e57] transition-colors" tabIndex={0}>
                  <Linkedin className="w-7 h-7" />
                </a>
              </div>
            </div>
          </section>
        </article>

        <section className="grid gap-6 md:grid-cols-3 mb-12">
          <Card className="bg-white border-2 border-[#00bd6d] overflow-hidden">
            <CardHeader className="bg-white">
              <CardTitle className="flex items-center text-[#00bd6d]">
                <Mail className="mr-2 h-5 w-5" />
                ইমেইল
              </CardTitle>
            </CardHeader>
            <CardContent className="bg-white text-gray-900">
              <a href={`mailto:${trainer.email}`} className="hover:underline break-all text-gray-900">
                {trainer.email}
              </a>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-[#00bd6d] overflow-hidden">
            <CardHeader className="bg-white">
              <CardTitle className="flex items-center text-[#00bd6d]">
                <Phone className="mr-2 h-5 w-5" />
                ফোন
              </CardTitle>
            </CardHeader>
            <CardContent className="bg-white text-gray-900">
              <a href={`tel:${trainer.phone}`} className="hover:underline text-gray-900">
                {trainer.phone}
              </a>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-[#00bd6d] overflow-hidden">
            <CardHeader className="bg-white">
              <CardTitle className="flex items-center text-[#00bd6d]">
                <Calendar className="mr-2 h-5 w-5" />
                যোগদানের তারিখ
              </CardTitle>
            </CardHeader>
            <CardContent className="bg-white text-gray-900">
              {new Date(trainer.joinDate).toLocaleDateString('bn-BD', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </CardContent>
          </Card>
        </section>

        {[{
          title: 'শিক্ষাগত যোগ্যতা',
          icon: <Book className="mr-3 h-6 w-6" />,
          items: trainer.education,
        }, {
          title: 'পাঠদানকৃত কোর্সসমূহ',
          icon: <Book className="mr-3 h-6 w-6" />,
          items: trainer.courses,
          isBadge: true,
        }, {
          title: 'অর্জনসমূহ',
          icon: <Award className="mr-3 h-6 w-6" />,
          items: trainer.achievements,
        }, {
          title: 'প্রকাশনাসমূহ',
          icon: <Book className="mr-3 h-6 w-6" />,
          items: trainer.publications,
        }].map(({ title, icon, items, isBadge }, idx) => (
          <section key={idx} className="mb-12">
            <Card className="bg-white border-2 border-[#00bd6d] overflow-hidden shadow-md">
              <CardHeader className="bg-[#00bd6d] border-b border-[#00bd6d]">
                <CardTitle className="flex items-center text-white">
                  {icon}
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent className="bg-white text-gray-900 py-4">
                {isBadge ? (
                  <div className="flex flex-wrap gap-3">
                    {items.map((item, i) => (
                      <Badge key={i} className="bg-[#00bd6d] text-white border-none">
                        {item}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <ul className="list-disc pl-5 space-y-2">
                    {items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </section>
        ))}

        <div className="text-center mt-8">
          <Button className="bg-[#00bd6d] hover:bg-[#009e57] text-white px-10 py-3 font-semibold rounded-md shadow-lg transition">
            যোগাযোগ করুন
          </Button>
        </div>
      </main>
    </div>
  )
}
