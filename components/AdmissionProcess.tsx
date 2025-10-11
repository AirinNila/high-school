import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ClipboardList, PenTool, GraduationCap, CheckCircle } from 'lucide-react'

const steps = [
  {
    title: 'আবেদন করুন',
    description: 'অনলাইনে অথবা সরাসরি বিদ্যালয়ের অফিসে আবেদন ফরম পূরণ করুন।',
    icon: ClipboardList
  },
  {
    title: 'ভর্তি পরীক্ষা দিন',
    description: 'নির্ধারিত সময়ে ভর্তি পরীক্ষায় অংশগ্রহণ করুন।',
    icon: PenTool
  },
  {
    title: 'ফলাফল প্রকাশ',
    description: 'ভর্তি পরীক্ষার ফলাফল ওয়েবসাইট এবং স্কুলের নোটিশ বোর্ডে প্রকাশিত হবে।',
    icon: GraduationCap
  },
  {
    title: 'ভর্তি নিশ্চিত করুন',
    description: 'প্রয়োজনীয় কাগজপত্র জমা দিয়ে সময়মতো ভর্তি নিশ্চিত করুন।',
    icon: CheckCircle
  }
]

export function AdmissionProcess() {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold text-green-900 mb-8 text-center">ভর্তি প্রক্রিয়ার ধাপসমূহ</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {steps.map((step, index) => (
          <Card 
            key={index} 
            className="bg-green-50 border-green-200 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <CardHeader>
              <CardTitle className="flex items-center text-green-800 text-xl">
                <step.icon className="mr-3 h-7 w-7 text-green-600" />
                {step.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-900 text-base">{step.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
