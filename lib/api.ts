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
  
  const notices: Notice[] = [
    {
      id: 1,
      title: '২০২৪ শিক্ষাবর্ষের ভর্তি পরীক্ষার ফলাফল প্রকাশ',
      date: '2024-06-15',
      content: `আমরা আনন্দের সাথে জানাচ্ছি যে ২০২৪ শিক্ষাবর্ষের ভর্তি পরীক্ষার ফলাফল প্রকাশ করা হয়েছে। সকল আবেদনকারীদের ধন্যবাদ জানাই তাদের আগ্রহ ও অংশগ্রহণের জন্য।
  
      ফলাফল দেখার জন্য আপনার রোল নম্বর ব্যবহার করে আমাদের ওয়েবসাইটের রেজাল্ট সেকশনে প্রবেশ করুন। যদি আপনার কোনো প্রশ্ন থাকে, অনুগ্রহ করে আমাদের একাডেমিক অফিসে যোগাযোগ করুন।
      
      নির্বাচিত শিক্ষার্থীদের অভিনন্দন! আপনাদের ভর্তি প্রক্রিয়া সম্পন্ন করার জন্য নির্ধারিত সময়ের মধ্যে প্রয়োজনীয় কাগজপত্র জমা দিতে ভুলবেন না।`,
      author: 'ড. মোহাম্মদ আলী',
      category: 'একাডেমিক',
      attachments: [
        {
          id: 1,
          fileName: 'admission_results_2024.pdf',
          fileSize: '2.3 MB',
          fileType: 'application/pdf'
        },
        {
          id: 2,
          fileName: 'admission_instructions.docx',
          fileSize: '524 KB',
          fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        }
      ]
    },
    {
      id: 2,
      title: 'গ্রীষ্মকালীন ছুটির নোটিশ: ১৫ জুলাই থেকে ৩০ জুলাই পর্যন্ত',
      date: '2024-07-01',
      content: `প্রিয় শিক্ষার্থী ও অভিভাবকগণ,
  
      আমরা ঘোষণা করছি যে আমাদের প্রতিষ্ঠান ১৫ জুলাই থেকে ৩০ জুলাই, ২০২৪ পর্যন্ত গ্রীষ্মকালীন ছুটি উপলক্ষে বন্ধ থাকবে। এই সময়ে সকল ক্লাস ও প্রশাসনিক কার্যক্রম স্থগিত থাকবে।
  
      শিক্ষার্থীদের জন্য নির্দেশনা:
      1. ছুটির সময় নিজেদের নিরাপদ রাখুন এবং স্বাস্থ্যবিধি মেনে চলুন।
      2. আপনাদের কোর্�� সিলেবাস পর্যালোচনা করে রাখুন।
      3. যে কোনো জরুরি প্রয়োজনে ইমেইলের মাধ্যমে যোগাযোগ করুন।
  
      ক্লাস পুনরায় শুরু হবে ১ আগস্ট, ২০২৪ তারিখে। সবাইকে ধন্যবাদ।`,
      author: 'প্রফেসর আহমেদ হোসেন',
      category: 'প্রশাসনিক',
      attachments: [
        {
          id: 3,
          fileName: 'summer_vacation_schedule.pdf',
          fileSize: '1.1 MB',
          fileType: 'application/pdf'
        }
      ]
    },
  ]
  
  export async function getNoticeById(id: number): Promise<Notice | undefined> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))
    return notices.find(notice => notice.id === id)
  }
  
  