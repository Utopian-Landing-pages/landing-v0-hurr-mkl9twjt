import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const testimonials = [
  {
    name: "موسى س.",
    title: "مؤسس",
    quote: "حر منحني القدرة على التعبير عن نفسي بحرية. لقد كان تغييراً جذرياً في حياتي.",
    initials: "م",
  },
  {
    name: "فاطمة ع.",
    title: "ناشطة اجتماعية",
    quote: "أخيراً منصة تحترم خصوصيتي وتمنحني الحرية للمشاركة في نقاشات هادفة.",
    initials: "ف",
  },
  {
    name: "أحمد ك.",
    title: "كاتب",
    quote: "الأمان والحرية التي توفرها حر لا مثيل لها. أشعر بالطمأنينة عند مشاركة أفكاري.",
    initials: "أ",
  },
  {
    name: "سارة م.",
    title: "طالبة",
    quote: "حر غيرت الطريقة التي أتواصل بها مع مجتمعي. مساحة آمنة للحوار البناء.",
    initials: "س",
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24" id="testimonials">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">ماذا يقول المستخدمون</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-2">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg font-bold">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-lg">{testimonial.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{testimonial.quote}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
