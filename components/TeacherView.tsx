'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Lock, User, FileText, ExternalLink } from 'lucide-react'
import Link from 'next/link'

// Mock data for demonstration
const mockStudents = [
  { id: 1, name: 'রহিম আহমেদ', email: 'rahim@example.com', phone: '01700000001', subject: 'কম্পিউটার', gpa: '3.75' },
  { id: 2, name: 'ফাতেমা খাতুন', email: 'fatema@example.com', phone: '01700000002', subject: 'ইলেকট্রিক্যাল', gpa: '3.80' },
  { id: 3, name: 'করিম উদ্দিন', email: 'karim@example.com', phone: '01700000003', subject: 'সিভিল', gpa: '3.65' },
]

const mockApplications = [
  { id: 1, name: 'আব্দুল্লাহ হাসান', email: 'abdullah@example.com', phone: '01700000004', subject: 'মেকানিক্যাল', status: 'পেন্ডিং' },
  { id: 2, name: 'নাজমুল হক', email: 'nazmul@example.com', phone: '01700000005', subject: 'ইলেকট্রনিক্স', status: 'যাচাই করা হচ্ছে' },
  { id: 3, name: 'সাবরিনা আক্তার', email: 'sabrina@example.com', phone: '01700000006', subject: 'আর্কিটেকচার', status: 'অনুমোদিত' },
]

export function TeacherView() {
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const handleLogin = () => {
    // In a real application, you would verify the password against a secure backend
    if (password === 'teacher123') {
      setIsAuthenticated(true)
    } else {
      alert('অবৈধ পাসওয়ার্ড')
    }
  }

  if (!isAuthenticated) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center text-2xl">
            <Lock className="mr-2 h-6 w-6 text-green-600" />
            শিক্ষক লগইন
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Input
                type="password"
                placeholder="পাসওয়ার্ড"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Button onClick={handleLogin} className="w-full bg-green-600 hover:bg-green-700 text-white">
              লগইন
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">শিক্ষক ড্যাশবোর্ড</CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="students">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="students">
              <User className="mr-2 h-4 w-4" />
              ভর্তি ইচ্ছুক শিক্ষার্থী
            </TabsTrigger>
            <TabsTrigger value="applications">
              <FileText className="mr-2 h-4 w-4" />
              আবেদনের তালিকা
            </TabsTrigger>
          </TabsList>
          <TabsContent value="students">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>নাম</TableHead>
                  <TableHead>ইমেইল</TableHead>
                  <TableHead>ফোন</TableHead>
                  <TableHead>ইচ্ছুক বিষয়</TableHead>
                  <TableHead>জিপিএ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockStudents.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{student.phone}</TableCell>
                    <TableCell>{student.subject}</TableCell>
                    <TableCell>{student.gpa}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
          <TabsContent value="applications">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>নাম</TableHead>
                  <TableHead>ইমেইল</TableHead>
                  <TableHead>ফোন</TableHead>
                  <TableHead>আবেদনকৃত বিষয়</TableHead>
                  <TableHead>স্টেটাস</TableHead>
                  <TableHead>বিস্তারিত</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockApplications.map((application) => (
                  <TableRow key={application.id}>
                    <TableCell>{application.name}</TableCell>
                    <TableCell>{application.email}</TableCell>
                    <TableCell>{application.phone}</TableCell>
                    <TableCell>{application.subject}</TableCell>
                    <TableCell>{application.status}</TableCell>
                    <TableCell>
                      <Link href={`/admission/applications/${application.id}`}>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          বিস্তারিত দেখুন
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}


