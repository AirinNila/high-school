'use client'

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from 'next/link'
import { ArrowLeft, Download, FileText, Calendar, User } from 'lucide-react'

interface Attachment {
  id: number
  fileName: string
  fileSize: string
  fileType: string
}

interface Notice {
  id: number
  title: string
  date: string
  content: string
  author: string
  category: string
  attachments: Attachment[]
}

interface NoticeDetailProps {
  notice: Notice
}

export function NoticeDetail({ notice }: NoticeDetailProps) {
  return (
    <div className="space-y-6 bg-white p-6 pt-10 rounded-md shadow-lg max-w-4xl mx-auto">
      <Link href="/notice" className="inline-flex items-center text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-md font-semibold transition-colors">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to All Notices
      </Link>

      <Card className="border-none shadow-none">
        <CardHeader className="bg-green-600 text-white rounded-t-md">
          <div className="flex justify-between items-start flex-wrap gap-2">
            <div>
              <CardTitle className="text-3xl font-bold mb-2">{notice.title}</CardTitle>
              <div className="flex items-center text-sm font-medium space-x-6">
                <span className="flex items-center">
                  <Calendar className="mr-1 h-5 w-5" />
                  {notice.date}
                </span>
                <span className="flex items-center">
                  <User className="mr-1 h-5 w-5" />
                  {notice.author}
                </span>
              </div>
            </div>
            <Badge variant="secondary" className="bg-yellow-400 hover:bg-yellow-500 hover:text-black text-black px-3 py-1 rounded-md font-semibold self-start">
              {notice.category}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="bg-gray-50 rounded-b-md py-4">
          <div className="prose max-w-none mb-6 text-gray-900">
            {notice.content.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4">{paragraph}</p>
            ))}
          </div>

          {notice.attachments.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold mb-4 text-gray-800">Attachments</h3>
              <div className="space-y-3">
                {notice.attachments.map((attachment) => (
                  <div
                    key={attachment.id}
                    className="flex items-center justify-between bg-green-100 p-4 rounded-md"
                  >
                    <div className="flex items-center">
                      <FileText className="mr-3 h-6 w-6 text-green-700" />
                      <span className="font-medium text-green-900">{attachment.fileName}</span>
                    </div>
                    <div className="flex items-center space-x-6">
                      <span className="text-sm text-green-800">{attachment.fileSize}</span>
                      <Button
                        variant="secondary"
                        size="sm"
                        className="bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => window.open(`/api/download/${attachment.id}`, '_blank')}
                      >
                        <Download className="mr-2 h-4 w-4" />
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
