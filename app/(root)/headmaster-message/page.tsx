// app/headmaster-message/page.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

export default function HeadmasterMessagePage() {
    return (
        <>
            <div className="min-h-screen  pt-32">
                <div className="max-w-4xl mx-auto px-4 py-10">
                    <Card className="bg-white shadow-md border border-gray-200">
                        <CardHeader className="text-center space-y-4">
                            <Image
                                src="/images/profile-of-caucasian-man-with-beard.png"
                                alt="Headmaster"
                                width={120}
                                height={120}
                                className="rounded-full mx-auto border border-green-600 object-cover"
                                style={{ width: 120, height: 120 }}
                            />

                            <CardTitle className="text-2xl font-semibold text-green-700">
                                প্রধান শিক্ষকের বার্তা
                            </CardTitle>
                            <p className="text-sm text-gray-500">মোঃ আব্দুল খালেক </p>
                        </CardHeader>
                        <CardContent className="prose max-w-none text-gray-800 leading-7">
                            <p>
                                بسم الله الرحمن الرحيم <br />
                                আসসালামু আলাইকুম ওয়া রহমাতুল্লাহ। <br />
                                প্রিয় শিক্ষার্থীবৃন্দ, <br />

                                মানবজীবনের সর্বোত্তম সম্পদ হলো জ্ঞান। জ্ঞান অর্জনই মানুষকে প্রকৃত মর্যাদার আসনে আসীন করে। ইসলাম এমন এক পরিপূর্ণ জীবনবিধান যা শুধু ইহকালীন সাফল্য নয়, পরকালীন মুক্তির দিকনির্দেশনাও প্রদান করে। সে কারণেই আমাদের কামিল মাদ্রাসা জ্ঞানচর্চার পাশাপাশি নৈতিকতা, আদর্শ ও চরিত্র গঠনের উপর বিশেষ গুরুত্বারোপ করে থাকে।
                            </p>
                            <p>
                                তোমরা যারা এই প্রতিষ্ঠানে অধ্যয়নরত, তোমাদের প্রতি আমার আন্তরিক আহ্বান— অধ্যবসায়, শৃঙ্খলা ও সত্যনিষ্ঠার মাধ্যমে নিজেকে আলোকিত মানুষ হিসেবে গড়ে তোলো। কেবল বইয়ের জ্ঞান নয়, বাস্তব জীবনে ইসলামি আদর্শের চর্চা করো। সমাজ, দেশ ও মানবতার সেবায় নিজেকে নিবেদিত করো।

                            </p>
                            <p>
                                আমরা বিশ্বাস করি, তোমাদের সাফল্যই হবে এই প্রতিষ্ঠানের গৌরব। আল্লাহ তায়ালা যেন তোমাদের জীবনকে জ্ঞানের আলো ও নেক আমলে পরিপূর্ণ করেন— এ দোয়া করি।
                            </p>
                            <p className="mt-6 font-semibold text-green-700">ধন্যবাদান্তে,<br />মোঃ আব্দুল খালেক <br />অধ্যক্ষ  <br /> শংকরবাটি হেফজুল উলুম ফায়েজা খানম কামিল মাদ্রাসা, চাঁপাইনবাবগঞ্জ</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    )
}
