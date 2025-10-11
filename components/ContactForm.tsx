'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Send } from 'lucide-react'

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    alert('বার্তা সফলভাবে পাঠানো হয়েছে!')
  }

  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm">
      <CardHeader className="pb-0">
        <CardTitle className="text-xl font-semibold text-gray-800">
          আমাদের সাথে যোগাযোগ করুন
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="আপনার নাম"
            className="bg-muted border border-gray-200 bg-gray-200 text-black focus:ring-2 focus:ring-green-500"
            required
          />
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="আপনার ইমেইল"
            className="bg-muted border border-gray-200 bg-gray-200 text-black focus:ring-2 focus:ring-green-500"
            required
          />
          <Input
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="বিষয়"
            className="bg-muted border border-gray-200 bg-gray-200 text-black focus:ring-2 focus:ring-green-500"
            required
          />
          <Textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="আপনার বার্তা"
            rows={5}
            className="bg-muted border border-gray-200 bg-gray-200 text-black focus:ring-2 focus:ring-green-500 placeholder:text-gray-500"
            required
          />
          <Button
            type="submit"
            className="w-full bg-green-500 hover:bg-green-600 text-white transition duration-150"
          >
            <Send className="h-4 w-4 mr-2" /> বার্তা পাঠান
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
