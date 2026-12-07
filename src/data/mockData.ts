import { Course, Persona, PricingPlan } from '../types';

export const PERSONAS: Persona[] = [
  {
    id: 'sara',
    name: 'سارا',
    age: 32,
    roleTitle: 'مدیر بازاریابی',
    goal: 'ساخت ابزار مارکتینگ با AI بدون وابستگی به تیم فنی',
    pain: 'وابستگی شدید به تیم فنی برای لندینگ‌ها و کمپین‌های تخصصی',
    avatar: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg'
  },
  {
    id: 'ali',
    name: 'علی',
    age: 28,
    roleTitle: 'مدیر محصول',
    goal: 'ساخت سریع MVP استارتاپ و تست ایده‌ها با هوش مصنوعی',
    pain: 'زمان‌بر بودن یادگیری کدهای سنتی و پیچیدگی‌های ری‌اکت و سرور',
    avatar: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg'
  }
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'مقدماتی Cursor و وایب کدینگ',
    slug: 'cursor-intro',
    description: 'یادگیری گام‌به‌گام کار با هوش مصنوعی Cursor برای خلق نرم‌افزار صرفاً با دستورات متنی فارسی و انگلیسی.',
    category: 'هوش مصنوعی',
    level: 'مبتدی',
    duration: '۴ ساعت و ۳۰ دقیقه',
    coverImage: '/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg',
    instructor: 'دکتر ارشیا راد',
    price: 490000,
    rating: 4.9,
    studentsCount: 1420,
    progress: 75,
    featured: true,
    lessons: [
      { id: 'l1', courseId: 'c1', title: 'آشنایی با محیط Cursor و فلسفه Vibe Coding', duration: '۲۵ دقیقه', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', summary: 'در این درس یاد می‌گیرید چطور بدون نوشتن خطی کد سنتی، دستورات خود را به هوش مصنوعی منتقل کنید.', completed: true },
      { id: 'l2', courseId: 'c1', title: 'طراحی لندینگ پیج مارکتینگ در ۱۵ دقیقه', duration: '۴۵ دقیقه', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', summary: 'ساخت یک صفحه فرود کامل با فرم ثبت‌نام و اتصال به دیتابیس با کمک پرامپت‌های دقیق.', completed: true },
      { id: 'l3', courseId: 'c1', title: 'عیب‌یابی خطاهای کد با هوش مصنوعی', duration: '۳۵ دقیقه', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', summary: 'چگونه ارورها را کپی کرده و به Cursor بدهیم تا در کسری از ثانیه حل کند.', completed: true },
      { id: 'l4', courseId: 'c1', title: 'انتشار نهایی و هاستینگ پروژه روی وب', duration: '۴۰ دقیقه', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', summary: 'آماده‌سازی خروجی نهایی و قرار دادن آن روی دامنه اختصاصی برای استفاده عموم.', completed: false }
    ]
  },
  {
    id: 'c2',
    title: 'ساخت MVP استارتاپی با AI Agents',
    slug: 'ai-mvp-startup',
    description: 'چگونه ایده کسب‌وکار خود را در ۷ روز با استفاده از ایجنت‌های هوش مصنوعی کدنویسی و لانچ کنید.',
    category: 'استارتاپ',
    level: 'متوسط',
    duration: '۶ ساعت',
    coverImage: '/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg',
    instructor: 'سارا تهرانی',
    price: 990000,
    rating: 4.8,
    studentsCount: 930,
    progress: 0,
    featured: true,
    lessons: [
      { id: 'l201', courseId: 'c2', title: 'تبدیل بوم مدل کسب‌وکار به پرامپت ساختاری', duration: '۳۰ دقیقه', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', summary: 'تعریف دقیق نیازمندی‌ها برای هوش مصنوعی.' },
      { id: 'l202', courseId: 'c2', title: 'طراحی داشبورد مدیریت و گزارش‌گیری', duration: '۵۰ دقیقه', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', summary: 'ساخت رابط کاربری ادمین و نمودارها.' }
    ]
  },
  {
    id: 'c3',
    title: 'اتوماسیون پیشرفته بازاریابی با Bolt.new',
    slug: 'bolt-marketing-automation',
    description: 'ساخت ابزارهای اختصاصی SEO، تحلیل کلیدواژه و ربات‌های تعاملی بدون حتی یک خط کد.',
    category: 'مارکتینگ',
    level: 'پیشرفته',
    duration: '۵ ساعت',
    coverImage: '/__l5e/assets-v1/1976ccb6-1d2e-4dd1-8031-88f332e16f8a/prototype-finance.jpg',
    instructor: 'کامران ناصری',
    price: 790000,
    rating: 4.9,
    studentsCount: 650,
    progress: 0,
    featured: false,
    lessons: [
      { id: 'l301', courseId: 'c3', title: 'مقدمه‌ای بر Bolt و قابلیت‌های فول‌استک آن', duration: '۴۰ دقیقه', videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', summary: 'بررسی محیط ابری Bolt.new.' }
    ]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'base',
    name: 'طرح پایه',
    priceToman: 490000,
    period: 'ماهانه',
    description: 'مناسب برای افراد و کارشناسانی که می‌خواهند با اصول وایب کدینگ آشنا شوند.',
    features: [
      'دسترسی به دوره مقدماتی Cursor',
      'انجمن پرسش و پاسخ دانشجویان',
      'گواهی پایان دوره معتبر',
      'بروزرسانی‌های رایگان محتوا'
    ]
  },
  {
    id: 'pro',
    name: 'طرح حرفه‌ای',
    priceToman: 990000,
    period: 'ماهانه',
    recommended: true,
    description: 'بهترین انتخاب برای مدیران محصول، بازاریابان و موسسین استارتاپ (مناسب علی).',
    features: [
      'دسترسی نامحدود به تمامی دوره‌های تخصصی',
      'پروژه‌های عملی و کدهای آماده',
      'جلسات پرسش و پاسخ زنده هفتگی با اساتید',
      'دسترسی به ایجنت‌های اختصاصی وایب کدینگ',
      'پشتیبانی اختصاصی تلگرامی'
    ]
  },
  {
    id: 'vip',
    name: 'طرح سازمانی VIP',
    priceToman: 1990000,
    period: 'ماهانه',
    description: 'ویژه تیم‌های بازاریابی و شرکت‌هایی که می‌خواهند به‌طور کامل برون‌سپاری فنی را کاهش دهند.',
    features: [
      'تمامی امکانات طرح حرفه‌ای',
      'مشاوره اختصاصی ۱ به ۱ ماهانه (۲ ساعت)',
      'بازبینی و رفکتور کد ابزار مارکتینگ شما',
      'گواهینامه سطح پیشرفته سازمانی'
    ]
  }
];
