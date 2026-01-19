import React from 'react';

export default function Header() {
  return (
    <header className="bg-background border-b py-4 sticky top-0 z-50 backdrop-blur-sm bg-background/95">
      <div className="container mx-auto flex justify-between items-center px-4">
        <div className="text-2xl font-bold text-foreground">Hurr (حر)</div>
        <nav>
          <ul className="flex gap-6">
            <li><a href="#about" className="text-foreground hover:text-primary transition-colors">حول</a></li>
            <li><a href="#features" className="text-foreground hover:text-primary transition-colors">الميزات</a></li>
            <li><a href="#testimonials" className="text-foreground hover:text-primary transition-colors">آراء المستخدمين</a></li>
            <li><a href="#contact" className="text-foreground hover:text-primary transition-colors">اتصل بنا</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
