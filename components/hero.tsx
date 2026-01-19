import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="py-16 md:py-28" id="about">
      <div className="container mx-auto text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance leading-tight">
          تحدث بحرية. تواصل بصراحة.
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto text-pretty leading-relaxed">
          حر يوفر مساحة آمنة للتعبير غير المقيد، مما يمكن المتحدثين بالعربية في الإمارات من المشاركة بحرية في النقاشات السياسية دون خوف من الرقابة أو مشاركة البيانات.
        </p>
        <Button size="lg" className="text-lg px-8 py-6 h-auto">
          انضم إلى حر اليوم
        </Button>
      </div>
    </section>
  )
}
