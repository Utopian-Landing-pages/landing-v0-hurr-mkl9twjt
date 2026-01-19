import { Button } from "@/components/ui/button"

export default function CTA() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground rounded-2xl mx-4" id="cta">
      <div className="container mx-auto text-center px-4">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-balance">هل أنت مستعد للتحدث بحرية؟</h2>
        <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto opacity-90 text-pretty leading-relaxed">
          انضم إلى مجتمع حر وشارك صوتك بدون قيود. مستقبل الحوار المفتوح يبدأ معك.
        </p>
        <Button size="lg" variant="secondary" className="text-lg px-8 py-6 h-auto">
          سجل الآن
        </Button>
      </div>
    </section>
  )
}
