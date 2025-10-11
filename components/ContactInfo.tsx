import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, Globe } from 'lucide-react'

export function ContactInfo() {
  const infoItems = [
    { icon: MapPin, text: "নতুনপাড়া, কাশিয়াডাঙ্গা, রাজশাহী, বাংলাদেশ" },
    { icon: Phone, text: "+৮৮০ ১৭১১-১২৩৪৫৬" },
    { icon: Mail, text: "info@school.edu.bd" },
    { icon: Globe, text: "www.school.edu.bd" },
  ]

  return (
    <Card className="bg-white shadow-md rounded-lg border border-gray-200">
      <CardHeader className="pb-2">
        <CardTitle className="text-2xl font-semibold text-gray-800 tracking-tight">
          যোগাযোগের তথ্য
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-2">
        {infoItems.map(({ icon: Icon, text }, index) => (
          <div key={index} className="flex items-start gap-3 text-gray-700">
            <Icon className="h-5 w-5 text-emerald-500 mt-1" />
            <span className="text-[15px] leading-tight">{text}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
