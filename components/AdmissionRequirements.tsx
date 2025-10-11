import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckSquare, FileText } from 'lucide-react'

const requirements = [
  'কমপক্ষে মাধ্যমিক (এসএসসি) বা সমমানের পরীক্ষায় উত্তীর্ণ হতে হবে।',
  'মাধ্যমিক পাশের মূল মার্কশীট (ট্রান্সক্রিপ্ট) জমা দিতে হবে।',
  'অভিভাবকের জন্ম সনদ বা আইডেন্টিটি প্রমাণপত্র জমা দিতে হবে।',
  'পাসপোর্ট সাইজের চারটি (৪) রঙিন ছবি জমা দিতে হবে।',
  'ভর্তির সময় অভিভাবককে বিদ্যালয়ে উপস্থিত থাকতে হবে।',
]

const fees = [
  { name: 'ভর্তি ফরম', amount: '১৫০/- (একবার)' },
  { name: 'ভর্তি ফি', amount: '৫০০/- (একবার)' },
  { name: 'শিক্ষা ফি', amount: '১২০০/- (প্রতি মাস)' },
  { name: 'বার্ষিক উন্নয়ন ফি', amount: '১০০০/- (প্রতি বছর)' },
]

export function AdmissionRequirements() {
  return (
    <div className="space-y-6">
      <Card className="bg-green-50 border-green-200 rounded-lg shadow-none">
        <CardHeader>
          <CardTitle className="flex items-center text-2xl text-green-900">
            <CheckSquare className="mr-3 h-6 w-6 text-green-800" />
            ভর্তি যোগ্যতা ও প্রয়োজনীয় কাগজপত্র
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc pl-6 space-y-2 text-green-900">
            {requirements.map((req, index) => (
              <li key={index}>{req}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="bg-green-50 border-green-200  rounded-lg shadow-none">
        <CardHeader>
          <CardTitle className="flex items-center text-2xl text-green-900">
            <FileText className="mr-3 h-6 w-6 text-green-800" />
            ফি সংক্রান্ত তথ্য
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-green-900">
            {fees.map((fee, index) => (
              <li key={index}>
                <span className="font-semibold">{fee.name}:</span> {fee.amount}
              </li>
            ))}
          </ul>
          <p className="mt-4">
            শিক্ষার মেয়াদ: ৫ বছর মেয়াদি, ১০টি সেমিস্টার
          </p>
          <p className="mt-2">
            ভর্তির সময় নিম্নলিখিত ফি নিম্নলিখিত একাউন্টে জমা দিতে হবে:
          </p>
          <p className="mt-2 font-mono whitespace-pre-line text-green-900">
            Account Name: রাজশাহী সরকারি স্কুল<br />
            Account Number: 123-456-7890<br />
            ব্যাংক: রাষ্ট্রায়ত্ত ব্যাংক, রাজশাহী শাখা<br />
            (আপনি যেকোনো শাখা থেকে এই একাউন্টে জমা দিতে পারেন)
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
