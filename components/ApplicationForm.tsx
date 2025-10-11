'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ClipboardList } from 'lucide-react'

export function ApplicationForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    fatherName: '',
    motherName: '',
    guardianPhone: '',
    studentPhone: '',
    district: '',
    passingYear: '',
    previousSchool: '',
    permanentAddress: '',
    admissionDate: '',
    interestedClass: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('আবেদন সফলভাবে জমা হয়েছে!')
  }

  return (
    <Card className="bg-green-50 border-green-200  shadow-lg rounded-lg">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl text-green-800 font-semibold">
          <ClipboardList className="mr-3 h-6 w-6 text-green-600" />
          ভর্তির আবেদন ফরম
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* নাম */}
            <div>
              <Label htmlFor="name" className="text-green-700 font-medium">শিক্ষার্থীর নাম</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* ইমেইল */}
            <div>
              <Label htmlFor="email" className="text-green-700 font-medium">ইমেইল (যদি থাকে)</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* পিতার নাম */}
            <div>
              <Label htmlFor="fatherName" className="text-green-700 font-medium">পিতার নাম</Label>
              <Input
                id="fatherName"
                name="fatherName"
                value={formData.fatherName}
                onChange={handleChange}
                required
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* মাতার নাম */}
            <div>
              <Label htmlFor="motherName" className="text-green-700 font-medium">মাতার নাম</Label>
              <Input
                id="motherName"
                name="motherName"
                value={formData.motherName}
                onChange={handleChange}
                required
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* অভিভাবকের ফোন */}
            <div>
              <Label htmlFor="guardianPhone" className="text-green-700 font-medium">অভিভাবকের ফোন</Label>
              <Input
                id="guardianPhone"
                name="guardianPhone"
                value={formData.guardianPhone}
                onChange={handleChange}
                required
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* ছাত্রের ফোন */}
            <div>
              <Label htmlFor="studentPhone" className="text-green-700 font-medium">শিক্ষার্থীর ফোন</Label>
              <Input
                id="studentPhone"
                name="studentPhone"
                value={formData.studentPhone}
                onChange={handleChange}
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* জেলা */}
            <div>
              <Label htmlFor="district" className="text-green-700 font-medium">জেলা</Label>
              <Input
                id="district"
                name="district"
                value={formData.district}
                onChange={handleChange}
                required
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* শেষ শিক্ষার বছর */}
            <div>
              <Label htmlFor="passingYear" className="text-green-700 font-medium">শেষ শিক্ষার বছর</Label>
              <Input
                id="passingYear"
                name="passingYear"
                type="number"
                min="1900"
                max="2100"
                value={formData.passingYear}
                onChange={handleChange}
                required
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* আগের বিদ্যালয়ের নাম */}
            <div className="md:col-span-2">
              <Label htmlFor="previousSchool" className="text-green-700 font-medium">আগের বিদ্যালয়ের নাম</Label>
              <Input
                id="previousSchool"
                name="previousSchool"
                value={formData.previousSchool}
                onChange={handleChange}
                required
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* স্থায়ী ঠিকানা */}
            <div className="md:col-span-2">
              <Label htmlFor="permanentAddress" className="text-green-700 font-medium">স্থায়ী ঠিকানা</Label>
              <Textarea
                id="permanentAddress"
                name="permanentAddress"
                value={formData.permanentAddress}
                onChange={handleChange}
                required
                rows={3}
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black rounded-md"
              />
            </div>

            {/* ভর্তি হতে ইচ্ছুক তারিখ */}
            <div>
              <Label htmlFor="admissionDate" className="text-green-700 font-medium">ভর্তি হতে ইচ্ছুক তারিখ</Label>
              <Input
                id="admissionDate"
                name="admissionDate"
                type="date"
                value={formData.admissionDate}
                onChange={handleChange}
                required
                className="border-green-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 text-black"
              />
            </div>

            {/* ভর্তি ইচ্ছুক শ্রেণি */}
            <div>
              <Label htmlFor="interestedClass" className="text-green-700 font-medium">ভর্তি ইচ্ছুক শ্রেণি</Label>
              <select
                id="interestedClass"
                name="interestedClass"
                value={formData.interestedClass}
                onChange={handleChange}
                required
                className="w-full p-2 border  rounded-md focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-500 bg-green-50 border-green-300  text-black"
              >
                <option value="">শ্রেণি নির্বাচন করুন</option>
                <option value="6">ষষ্ঠ (৬ষ্ঠ)</option>
                <option value="7">সপ্তম (৭ম)</option>
                <option value="8">অষ্টম (৮ম)</option>
                <option value="9">নবম (৯ম)</option>
                <option value="10">দশম (১০ম)</option>
                {/* প্রয়োজনমত আরও যোগ করতে পারেন */}
              </select>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold transition-colors"
          >
            আবেদন জমা দিন
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
