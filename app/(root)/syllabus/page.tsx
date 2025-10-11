'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Download, Printer } from 'lucide-react'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

type Subject = {
    name: string
    downloadLink: string
    printLink: string
}

const syllabusData: Record<string, Subject[]> = {
    'Class 6': [
        { name: 'Bangla', downloadLink: '#', printLink: '#' },
        { name: 'English', downloadLink: '#', printLink: '#' },
        { name: 'Math', downloadLink: '#', printLink: '#' },
        { name: 'Science', downloadLink: '#', printLink: '#' },
    ],
    'Class 7': [
        { name: 'Bangla', downloadLink: '#', printLink: '#' },
        { name: 'English', downloadLink: '#', printLink: '#' },
        { name: 'Math', downloadLink: '#', printLink: '#' },
        { name: 'ICT', downloadLink: '#', printLink: '#' },
    ],
    'Class 8': [
        { name: 'Bangla', downloadLink: '#', printLink: '#' },
        { name: 'English', downloadLink: '#', printLink: '#' },
        { name: 'Math', downloadLink: '#', printLink: '#' },
        { name: 'Biology', downloadLink: '#', printLink: '#' },
    ],
    'Class 9': [
        { name: 'Physics', downloadLink: '#', printLink: '#' },
        { name: 'Chemistry', downloadLink: '#', printLink: '#' },
        { name: 'Math', downloadLink: '#', printLink: '#' },
        { name: 'ICT', downloadLink: '#', printLink: '#' },
    ],
}

export default function SyllabusPage() {
    const [selectedClass, setSelectedClass] = useState<string>('Class 6')

    return (
        <div className="min-h-screen bg-[#fefefe] px-4 py-10 pt-32">
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
                    <h1 className="text-4xl font-bold text-[#1f2937]">📘 সিলেবাস</h1>

                    <Select onValueChange={setSelectedClass} defaultValue="Class 6">
                        <SelectTrigger className="w-[220px] bg-gradient-to-r from-[#00bd6d] to-[#00a95f] text-white font-semibold border-none shadow-md hover:shadow-lg rounded-lg transition-all duration-300">
                            <SelectValue placeholder="শ্রেণি নির্বাচন করুন" />
                        </SelectTrigger>

                        <SelectContent className="bg-white text-gray-800 border border-gray-200 shadow-xl rounded-md mt-2">
                            {Object.keys(syllabusData).map((className) => (
                                <SelectItem
                                    key={className}
                                    value={className}
                                    className="py-2 px-3 hover:bg-[#f0fdf4] cursor-pointer rounded-sm transition-all font-medium"
                                >
                                    📘 {className}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>

                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {syllabusData[selectedClass]?.map((subject, index) => (
                        <Card
                            key={index}
                            className="bg-white border border-gray-200 shadow-md hover:shadow-lg transition rounded-lg"
                        >
                            <CardHeader className="pb-2">
                                <CardTitle className="text-xl font-semibold text-[#1f2937]">
                                    {subject.name}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="flex justify-between items-center pt-0">
                                <a href={subject.downloadLink} target="_blank" rel="noopener noreferrer">
                                    <Button className="bg-[#00bd6d] hover:bg-[#00a95f] text-white font-medium text-sm">
                                        <Download className="h-4 w-4 mr-1" />
                                        ডাউনলোড
                                    </Button>
                                </a>
                                <a href={subject.printLink} target="_blank" rel="noopener noreferrer">
                                    <Button className="bg-[#facc15] hover:bg-[#eab308] text-black font-medium text-sm">
                                        <Printer className="h-4 w-4 mr-1" />
                                        প্রিন্ট
                                    </Button>
                                </a>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    )
}
