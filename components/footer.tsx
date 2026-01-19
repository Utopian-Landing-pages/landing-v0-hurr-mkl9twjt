import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-background border-t py-8 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4">حر (Hurr)</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              منصة التواصل الاجتماعي للمتحدثين بالعربية في الإمارات. مساحة آمنة للتعبير الحر.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">حول المنصة</a></li>
              <li><a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">الميزات</a></li>
              <li><a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors">آراء المستخدمين</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">سياسة الخصوصية</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-lg mb-4">تواصل معنا</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>البريد الإلكتروني: info@hurr.ae</li>
              <li>الإمارات العربية المتحدة</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Hurr (حر). جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
