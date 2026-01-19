import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldCheck, Users, MessageSquare } from "lucide-react"

export default function Features() {
  return (
    <section className="py-16 md:py-24 bg-muted/30" id="features">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">لماذا حر؟</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <ShieldCheck className="h-10 w-10 mb-4 text-primary" />
              <CardTitle className="text-xl">سرية لا تُخترق</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                هويتك محمية بالتشفير من طرف إلى طرف والحسابات المجهولة. خصوصيتك أولويتنا القصوى.
              </CardDescription>
            </CardContent>
          </Card>
          
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <Users className="h-10 w-10 mb-4 text-primary" />
              <CardTitle className="text-xl">تواصل منفتح</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                شارك في نقاشات مفتوحة وصادقة مع متحدثين عرب آخرين في الإمارات. بناء مجتمع قوي معاً.
              </CardDescription>
            </CardContent>
          </Card>
          
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <MessageSquare className="h-10 w-10 mb-4 text-primary" />
              <CardTitle className="text-xl">حرية التعبير</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base leading-relaxed">
                شارك أفكارك وآرائك دون خوف من الرقابة أو مشاركة البيانات. صوتك مهم ويستحق أن يُسمع.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
