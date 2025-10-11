import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { ArrowLeft, User, Book, GraduationCap } from 'lucide-react'
import Link from 'next/link'

interface ApplicationDetailsProps {
  id: string
}

export function ApplicationDetails({ id }: ApplicationDetailsProps) {
  // In a real application, you would fetch the application details based on the id
  const application = {
    id: id,
    name: 'আব্দুল্লাহ হাসান',
    fatherName: 'মোহাম্মদ হাসান',
    motherName: 'ফাতেমা বেগম',
    dateOfBirth: '2000-05-15',
    gender: 'পুরুষ',
    email: 'abdullah@example.com',
    phone: '01700000004',
    address: 'বাড়ি নং ১২৩, রোড নং ৪৫, ঢাকা-১২১২',
    sscResult: {
      passingYear: '2018',
      board: 'ঢাকা',
      rollNumber: '123456',
      registrationNumber: '987654',
      gpa: '4.50',
      mathGpa: '5.00',
      group: 'বিজ্ঞান',
    },
    appliedSubject: 'মেকানিক্যাল',
    applicationDate: '2023-06-01',
    status: 'পেন্ডিং',
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link href="/admission">
          <Button variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" /> ফিরে যান
          </Button>
        </Link>
        <Button variant="outline">আবেদন স্টেটাস: {application.status}</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <User className="mr-2 h-6 w-6 text-green-600" />
            আবেদনকারীর তথ্য
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">নাম</TableCell>
                <TableCell>{application.name}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">পিতার নাম</TableCell>
                <TableCell>{application.fatherName}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">মাতার নাম</TableCell>
                <TableCell>{application.motherName}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">জন্ম তারিখ</TableCell>
                <TableCell>{application.dateOfBirth}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">লিঙ্গ</TableCell>
                <TableCell>{application.gender}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">ইমেইল</TableCell>
                <TableCell>{application.email}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">ফোন</TableCell>
                <TableCell>{application.phone}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">ঠিকানা</TableCell>
                <TableCell>{application.address}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <GraduationCap className="mr-2 h-6 w-6 text-green-600" />
            শিক্ষাগত যোগ্যতা
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">পাসের সাল</TableCell>
                <TableCell>{application.sscResult.passingYear}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">বোর্ড</TableCell>
                <TableCell>{application.sscResult.board}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">রোল নম্বর</TableCell>
                <TableCell>{application.sscResult.rollNumber}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">রেজিস্ট্রেশন নম্বর</TableCell>
                <TableCell>{application.sscResult.registrationNumber}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">জিপিএ</TableCell>
                <TableCell>{application.sscResult.gpa}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">গণিতে জিপিএ</TableCell>
                <TableCell>{application.sscResult.mathGpa}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">বিভাগ</TableCell>
                <TableCell>{application.sscResult.group}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl flex items-center">
            <Book className="mr-2 h-6 w-6 text-green-600" />
            আবেদনের তথ্য
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">আবেদনকৃত বিষয়</TableCell>
                <TableCell>{application.appliedSubject}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">আবেদনের তারিখ</TableCell>
                <TableCell>{application.applicationDate}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

