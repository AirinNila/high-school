import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Map() {
  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-2xl text-gray-800">আমাদের অবস্থান</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="aspect-video relative overflow-hidden rounded-md border border-gray-200">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14535.364939959417!2d88.58016367729492!3d24.36474070000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fbef0bba2f9ef1%3A0x5a4a7fac33f9c1e5!2sRajshahi%20Polytechnic%20Institute!5e0!3m2!1sen!2sbd!4v1689242118025!5m2!1sen!2sbd"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            className="absolute inset-0 w-full h-full rounded-md"
          ></iframe>
        </div>
      </CardContent>
    </Card>
  )
}
