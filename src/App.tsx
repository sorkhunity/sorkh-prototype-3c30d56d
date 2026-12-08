import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PersonaSwitcher } from './components/PersonaSwitcher';
import { COURSES, PERSONAS, PRICING_PLANS } from './data/mockData';
import { Course, Lesson, Persona } from './types';
import { 
  Sparkles, Play, CheckCircle, Clock, BookOpen, Star, Users, 
  ArrowRight, ShieldCheck, Zap, Award, Check, ChevronLeft, 
  Video, FileText, CheckSquare, BarChart2, Flame, User, Lock
} from 'lucide-react';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>(() => {
    return window.location.hash || '#/';
  });
  const [currentPersona, setCurrentPersona] = useState<Persona>(PERSONAS[0]); // Sara by default
  const [courses, setCourses] = useState<Course[]>(COURSES);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('c1');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('l1');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [checkoutModalPlan, setCheckoutModalPlan] = useState<any | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState<boolean>(false);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '#/';
      setCurrentRoute(hash);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (route: string) => {
    window.location.hash = route;
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Toggle lesson completion
  const handleToggleLesson = (courseId: string, lessonId: string) => {
    setCourses(prev => prev.map(course => {
      if (course.id !== courseId) return course;
      const updatedLessons = course.lessons.map(l => {
        if (l.id === lessonId) {
          return { ...l, completed: !l.completed };
        }
        return l;
      });
      // Recalculate progress
      const completedCount = updatedLessons.filter(l => l.completed).length;
      const newProgress = Math.round((completedCount / updatedLessons.length) * 100);
      return {
        ...course,
        lessons: updatedLessons,
        progress: newProgress
      };
    }));
    showToast?.('وضعیت درس با موفقیت به‌روز شد ✅');
  };

  // Render current view
  const renderContent = () => {
    if (currentRoute.startsWith('#/lesson')) {
      const course = courses.find(c => c.id === selectedCourseId) || courses[0];
      const lesson = course.lessons.find(l => l.id === selectedLessonId) || course.lessons[0];
      return (
        <LessonPlayer 
          course={course} 
          currentLesson={lesson}
          onSelectLesson={(lId) => setSelectedLessonId(lId)}
          onToggleLesson={handleToggleLesson}
          onBack={() => navigateTo('#/dashboard')}
          showToast={showToast}
        />
      );
    }

    if (currentRoute.startsWith('#/dashboard')) {
      return (
        <Dashboard 
          persona={currentPersona}
          courses={courses}
          onStartLesson={(cId, lId) => {
            setSelectedCourseId(cId);
            setSelectedLessonId(lId);
            navigateTo('#/lesson');
          }}
          onExploreCatalog={() => navigateTo('#/catalog')}
          showToast={showToast}
        />
      );
    }

    if (currentRoute.startsWith('#/catalog')) {
      return (
        <CourseCatalog 
          courses={courses}
          onSelectCourse={(cId) => {
            setSelectedCourseId(cId);
            const c = courses.find(item => item.id === cId);
            if (c && c.lessons.length > 0) {
              setSelectedLessonId(c.lessons[0].id);
            }
            navigateTo('#/lesson');
          }}
          showToast={showToast}
        />
      );
    }

    if (currentRoute.startsWith('#/pricing')) {
      return (
        <PricingPage 
          onSelectPlan={(plan) => setCheckoutModalPlan(plan)}
        />
      );
    }

    // Default: Landing Page
    return (
      <LandingPage 
        onExploreCatalog={() => navigateTo('#/catalog')}
        onOpenDashboard={() => navigateTo('#/dashboard')}
        onSelectCourse={(cId) => {
          setSelectedCourseId(cId);
          navigateTo('#/lesson');
        }}
        persona={currentPersona}
      />
    );
  };

  return (
    <div className="min-h-dvh bg-[#0F172A] text-slate-100 flex flex-col font-sans selection:bg-[#7C3AED] selection:text-white" dir="rtl">
      {/* Persona Switcher Banner for Demo */}
      <PersonaSwitcher 
        currentPersona={currentPersona} 
        personas={PERSONAS}
        onSelectPersona={(p) => {
          setCurrentPersona(p);
          showToast?.(`پروفایل به ${p.name} (${p.roleTitle}) تغییر یافت.`);
        }} 
      />

      {/* Main Header */}
      <Header 
        currentRoute={currentRoute} 
        onNavigate={navigateTo} 
        currentPersona={currentPersona}
        personas={PERSONAS}
        onSelectPersona={(p) => {
          setCurrentPersona(p);
          showToast?.(`پروفایل به ${p.name} (${p.roleTitle}) تغییر یافت.`);
        }}
      />

      {/* Main Area */}
      <main className="flex-1">
        {renderContent()}
      </main>

      {/* Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#7C3AED] text-white px-6 py-3 rounded-2xl shadow-2xl shadow-[#7C3AED]/50 flex items-center gap-3 border border-[#C084FC]/40 animate-bounce">
          <Sparkles className="w-5 h-5 text-[#C084FC]" />
          <span className="font-medium text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Mock Checkout Modal */}
      {checkoutModalPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#0F172A] border border-[#7C3AED]/40 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl shadow-[#7C3AED]/30 relative">
            {!checkoutSuccess ? (
              <>
                <div className="w-12 h-12 rounded-2xl bg-[#7C3AED]/20 border border-[#7C3AED]/40 flex items-center justify-center mb-4 text-[#0F172A]">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">تکمیل اشتراک {checkoutModalPlan.name}</h3>
                <p className="text-sm text-slate-400 mb-6">
                  مبلغ قابل پرداخت: <strong className="text-[#C084FC]">{(checkoutModalPlan.priceToman ?? 0).toLocaleString('fa-IR')} تومان</strong> ({checkoutModalPlan.period})
                </p>

                <div className="space-y-4 mb-6 text-sm">
                  <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700">
                    <p className="text-slate-300 font-medium mb-1">حساب کاربری فعال:</p>
                    <p className="text-[#C084FC] font-bold">{currentPersona.name} ({currentPersona.roleTitle})</p>
                  </div>
                  <div className="p-3 bg-[#7C3AED]/10 border border-[#7C3AED]/30 rounded-xl text-xs text-slate-300">
                    🔒 درگاه پرداخت تستی امن باروین آکادمی. بدون کسر وجه واقعی.
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => {
                      setCheckoutSuccess(true);
                      setTimeout(() => {
                        setCheckoutSuccess(false);
                        setCheckoutModalPlan(null);
                        showToast?.(`اشتراک ${checkoutModalPlan.name} با موفقیت فعال شد! 🎉`);
                        navigateTo('#/dashboard');
                      }, 1500);
                    }}
                    className="flex-1 bg-[#7C3AED] hover:bg-[#0F172A] text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-[#7C3AED]/40 transition-all text-sm"
                  >
                    تایید و پرداخت تستی
                  </button>
                  <button 
                    onClick={() => setCheckoutModalPlan(null)}
                    className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-medium text-sm transition-colors"
                  >
                    انصراف
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/40 animate-pulse">
                  <Check className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">پرداخت با موفقیت انجام شد!</h4>
                <p className="text-sm text-slate-400">در حال انتقال به داشبورد اختصاصی...</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// LANDING PAGE
// -----------------------------------------------------------------------------
function LandingPage({ onExploreCatalog, onOpenDashboard, onSelectCourse, persona = {} }: { 
  onExploreCatalog: () => void;
  onOpenDashboard: () => void;
  onSelectCourse: (cId: string) => void;
  persona: Persona;
}) {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-[#7C3AED]/20 via-[#0F172A] to-[#0F172A] border-b border-[#7C3AED]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Right text content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-right">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-[#0F172A] text-xs font-bold shadow-inner">
                <Sparkles className="w-4 h-4" />
                <span>نسل جدید برنامه‌نویسی با هوش مصنوعی (Vibe Coding)</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                بدون نیاز به کدنویسی، <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C084FC] via-[#7C3AED] to-purple-400">
                  نرم‌افزار دلخواهت را خلق کن
                </span>
              </h1>
              
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                باروین آکادمی پلتفرم تخصصی بازاریابان، مدیران محصول و کارآفرینانی مثل <strong className="text-white">{persona.name}</strong> است که می‌خواهند بدون درگیر شدن با کدهای سنتی پیچیده، با پرامپت و هوش مصنوعی ابزار مارکتینگ و MVP بسازند.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button 
                  onClick={onExploreCatalog}
                  className="w-full sm:w-auto bg-[#7C3AED] hover:bg-[#0F172A] text-white font-bold px-8 py-4 rounded-2xl shadow-xl shadow-[#7C3AED]/40 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-0.5 text-base"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>مشاهده کاتالوگ دوره‌ها</span>
                </button>
                <button 
                  onClick={onOpenDashboard}
                  className="w-full sm:w-auto bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-[#7C3AED]/40 font-semibold px-8 py-4 rounded-2xl flex items-center justify-center gap-2 transition-all text-base"
                >
                  <BarChart2 className="w-5 h-5 text-[#C084FC]" />
                  <span>ورود به داشبورد یادگیرنده ({persona.name})</span>
                </button>
              </div>

              {/* Stats badges */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-800/80">
                <div>
                  <div className="text-2xl lg:text-3xl font-black text-white">۱,۴۲۰+</div>
                  <div className="text-xs text-slate-400 mt-1">دانشجوی فعال</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-black text-[#C084FC]">۹۸٪</div>
                  <div className="text-xs text-slate-400 mt-1">رضایت کاربران</div>
                </div>
                <div>
                  <div className="text-2xl lg:text-3xl font-black text-white">۱۵+</div>
                  <div className="text-xs text-slate-400 mt-1">پروژه عملی</div>
                </div>
              </div>
            </div>

            {/* Left image banner */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-2 bg-gradient-to-r from-[#7C3AED] to-[#C084FC] rounded-3xl blur-xl opacity-30 animate-pulse"></div>
                <div className="relative rounded-3xl overflow-hidden border-2 border-[#7C3AED]/40 shadow-2xl bg-slate-900">
                  <img 
                    src="/__l5e/assets-v1/98d8ffa5-5795-43d1-9483-36cf17ba7406/prototype-tech.jpg" 
                    alt="باروین آکادمی - وایب کدینگ با هوش مصنوعی" 
                    className="w-full h-80 sm:h-96 object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 right-4 left-4 bg-[#0F172A]/90 backdrop-blur-md p-4 rounded-2xl border border-[#7C3AED]/30 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#7C3AED] flex items-center justify-center shrink-0 shadow-lg shadow-[#7C3AED]/50">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm">دوره ویژه سارا و علی</h4>
                      <p className="text-xs text-slate-300">مقدماتی Cursor و ساخت ابزار مارکتینگ بدون کد</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Personas Context Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">باروین آکادمی برای چه کسانی ساخته شده است؟</h2>
          <p className="text-slate-400 text-sm sm:text-base">
            اگر شما هم مثل سارا یا علی از پیچیدگی‌های فنی خسته شده‌اید و می‌خواهید با هوش مصنوعی ایده‌هایتان را زنده کنید:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PERSONAS.map(p => (
            <div key={p.id} className="bg-slate-900/80 border border-[#7C3AED]/30 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl hover:border-[#7C3AED] transition-colors">
              <div className="flex items-center gap-4 mb-6">
                <img src={p.avatar} alt={p.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-[#7C3AED]" />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-black text-white">{p.name}</h3>
                    <span className="text-xs bg-[#7C3AED]/20 text-[#0F172A] px-2.5 py-1 rounded-full border border-[#7C3AED]/40 font-semibold">{p.roleTitle}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">سن: {p.age} سال</p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700">
                  <span className="text-[#C084FC] font-bold block mb-1">🎯 هدف اصلی:</span>
                  <p className="text-slate-300">{p.goal}</p>
                </div>
                <div className="bg-rose-950/20 p-4 rounded-2xl border border-rose-900/30">
                  <span className="text-rose-400 font-bold block mb-1">⚡ دردسرهای قبلی:</span>
                  <p className="text-slate-300">{p.pain}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-xs font-bold text-[#C084FC] uppercase tracking-wider mb-2">یادگیری عملی</div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">دوره‌های برگزیده وایب کدینگ</h2>
          </div>
          <button 
            onClick={onExploreCatalog}
            className="text-sm font-bold text-[#C084FC] hover:text-white flex items-center gap-1 transition-colors group"
          >
            <span>مشاهده همه دوره‌ها</span>
            <ChevronLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COURSES.map(course => (
            <div key={course.id} className="bg-slate-900/90 border border-[#7C3AED]/30 rounded-3xl overflow-hidden shadow-xl hover:shadow-[#7C3AED]/20 hover:border-[#7C3AED] transition-all flex flex-col group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.coverImage} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-[#0F172A]/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#C084FC] border border-[#7C3AED]/40">
                  {course.category}
                </div>
                <div className="absolute bottom-3 left-3 bg-[#7C3AED] text-white px-3 py-1 rounded-full text-xs font-bold">
                  {course.level}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-[#C084FC] transition-colors">{course.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">{course.description}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-[#C084FC]" /> {course.duration}</span>
                    <span className="flex items-center gap-1"><Users className="w-4 h-4 text-[#C084FC]" /> {course.studentsCount} دانشجو</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-500 block">مبلغ دوره</span>
                      <span className="text-lg font-black text-white">{(course.price ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-400">تومان</span></span>
                    </div>
                    <button 
                      onClick={() => onSelectCourse?.(course.id)}
                      className="bg-[#7C3AED] hover:bg-[#0F172A] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-[#7C3AED]/40 transition-all flex items-center gap-2"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>شروع یادگیری</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-slate-900/60 border-y border-[#7C3AED]/20 py-20">
         چرا باروین آکادمی؟
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">چرا روش «وایب کدینگ» دنیای مارکتینگ و محصول را متحول کرده است؟</h2>
            <p className="text-slate-400 text-sm">دیگر نیازی به ماه‌ها یادگیری جاوا اسکریپت و ری‌اکت نیست. فقط کافیست بخواهید.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#0F172A] p-8 rounded-3xl border border-[#7C3AED]/30 shadow-xl space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#7C3AED]/20 border border-[#7C3AED]/40 flex items-center justify-center text-[#0F172A]">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">سرعت ۱۰ برابری در ساخت</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                ایده‌ای که ساختنش با روش‌های سنتی هفته‌ها طول می‌کشید، حالا با پرامپت‌نویسی دقیق در چند ساعت آماده می‌شود.
              </p>
            </div>

            <div className="bg-[#0F172A] p-8 rounded-3xl border border-[#7C3AED]/30 shadow-xl space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#7C3AED]/20 border border-[#7C3AED]/40 flex items-center justify-center text-[#0F172A]">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">استقلال کامل از تیم فنی</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                مدیران بازاریابی مثل سارا می‌توانند لندینگ‌ها، کمپین‌ها و ابزارهای تعاملی خود را شخصاً و بدون منت کشیدن خلق کنند.
              </p>
            </div>

            <div className="bg-[#0F172A] p-8 rounded-3xl border border-[#7C3AED]/30 shadow-xl space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#7C3AED]/20 border border-[#7C3AED]/40 flex items-center justify-center text-[#0F172A]">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white">پروژه‌های واقعی و کاربردی</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                تمامی آموزش‌ها بر اساس نمونه کارهای واقعی استارتاپی و ابزارهای مارکتینگ بازار ایران تدوین شده‌اند.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// -----------------------------------------------------------------------------
// COURSE CATALOG PAGE
// -----------------------------------------------------------------------------
function CourseCatalog({ courses = [], onSelectCourse, showToast }: { 
  courses: Course[];
  onSelectCourse: (cId: string) => void;
  showToast: (msg: string) => void;
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('همه');

  const categories = ['همه', 'هوش مصنوعی', 'استارتاپ', 'مارکتینگ'];

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'همه' || c.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black text-white">کاتالوگ دوره‌های تخصصی باروین</h1>
        <p className="text-slate-400 text-sm sm:text-base">
          دوره‌های جامع وایب‌کدینگ با هوش مصنوعی برای خلق نرم‌افزار بدون کدنویسی سنتی
        </p>
      </div>

      {/* Filter and Search bar */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-900/80 p-4 rounded-2xl border border-[#7C3AED]/30">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedCategory === cat 
                  ? 'bg-[#7C3AED] text-white shadow-lg shadow-[#7C3AED]/40' 
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-72">
          <input 
            type="text"
            placeholder="جستجو در عنوان یا توضیحات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#7C3AED]"
          />
        </div>
      </div>

      {/* Course Cards Grid */}
      {filteredCourses.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/40 rounded-3xl border border-dashed border-slate-700">
          <BookOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">دوره‌ای یافت نشد</h3>
          <p className="text-sm text-slate-400">لطفاً کلیدواژه جستجو یا دسته‌بندی را تغییر دهید.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div key={course.id} className="bg-slate-900/90 border border-[#7C3AED]/30 rounded-3xl overflow-hidden shadow-xl hover:border-[#7C3AED] transition-all flex flex-col group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={course.coverImage} 
                  alt={course.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-[#0F172A]/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#C084FC] border border-[#7C3AED]/40">
                  {course.category}
                </div>
                <div className="absolute bottom-3 left-3 bg-[#7C3AED] text-white px-3 py-1 rounded-full text-xs font-bold">
                  {course.level}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                    <span>مدرس: {course.instructor}</span>
                    <span className="flex items-center gap-1 text-amber-400 font-bold"><Star className="w-3.5 h-3.5 fill-current" /> {course.rating}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#C084FC] transition-colors">{course.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">{course.description}</p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-[#C084FC]" /> {course.duration}</span>
                    <span className="flex items-center gap-1"><Users className="w-4 h-4 text-[#C084FC]" /> {course.studentsCount} دانشجو</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-500 block">سرمایه‌گذاری</span>
                      <span className="text-lg font-black text-white">{(course.price ?? 0).toLocaleString('fa-IR')} <span className="text-xs font-normal text-slate-400">تومان</span></span>
                    </div>
                    <button 
                      onClick={() => {
                        onSelectCourse?.(course.id);
                        showToast?.(`ورود به دوره: ${course.title}`);
                      }}
                      className="bg-[#7C3AED] hover:bg-[#0F172A] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-lg shadow-[#7C3AED]/40 transition-all flex items-center gap-2"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>ثبت‌نام و ورود</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// -----------------------------------------------------------------------------
// DASHBOARD LEARNER (Sara's Dashboard)
// -----------------------------------------------------------------------------
function Dashboard({ persona = {}, courses = [], onStartLesson, onExploreCatalog, showToast }: { 
  persona: Persona;
  courses: Course[];
  onStartLesson: (cId: string, lId: string) => void;
  onExploreCatalog: () => void;
  showToast: (msg: string) => void;
}) {
  const activeCourse = courses.find(c => c.id === 'c1') || courses[0];
  const completedLessonsCount = activeCourse.lessons.filter(l => l.completed).length;
  const totalLessonsCount = activeCourse.lessons.length;
  const progressPercent = activeCourse.progress ?? 75;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* User Welcome Banner */}
      <div className="bg-gradient-to-r from-[#7C3AED]/30 via-slate-900 to-slate-900 border border-[#7C3AED]/40 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent to-[#7C3AED]/15 pointer-events-none"></div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            <img src={persona.avatar} alt={persona.name} className="w-20 h-20 rounded-2xl object-cover border-2 border-[#7C3AED] shadow-lg" />
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl sm:text-3xl font-black text-white">سلام، {persona.name}! 👋</h1>
                <span className="text-xs bg-[#7C3AED] text-white px-3 py-1 rounded-full font-bold">{persona.roleTitle}</span>
              </div>
              <p className="text-slate-300 text-sm">
                آماده برای توسعه ابزار مارکتینگ بعدی بدون تیم فنی؟ پیشرفتت عالیه!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-900/90 border border-[#7C3AED]/30 p-4 rounded-2xl">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Flame className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="text-xl font-black text-white">۵ روز پیوسته</div>
              <div className="text-xs text-slate-400">استریک یادگیری فعال 🔥</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-slate-900/80 border border-[#7C3AED]/30 p-6 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-sm">
            <span>دوره‌های در حال یادگیری</span>
            <BookOpen className="w-5 h-5 text-[#C084FC]" />
          </div>
          <div className="text-3xl font-black text-white">۱ دوره فعال</div>
          <p className="text-xs text-slate-400">مقدماتی Cursor و وایب کدینگ</p>
        </div>

        <div className="bg-slate-900/80 border border-[#7C3AED]/30 p-6 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-sm">
            <span>دروس تکمیل شده</span>
            <CheckCircle className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="text-3xl font-black text-emerald-400">{completedLessonsCount} از {totalLessonsCount} درس</div>
          <p className="text-xs text-slate-400">۷۵٪ پیشرفت کلی دوره جاری</p>
        </div>

        <div className="bg-slate-900/80 border border-[#7C3AED]/30 p-6 rounded-3xl space-y-2 shadow-xl">
          <div className="flex items-center justify-between text-slate-400 text-sm">
            <span>گواهی‌های کسب شده</span>
            <Award className="w-5 h-5 text-[#C084FC]" />
          </div>
          <div className="text-3xl font-black text-white">آماده صدور</div>
          <p className="text-xs text-slate-400">پس از اتمام آخرین درس پروژه</p>
        </div>
      </div>

      {/* Active Course Progress Card */}
      <div className="bg-slate-900/90 border border-[#7C3AED]/40 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#C084FC] uppercase tracking-wider mb-1 block">دوره در حال پیگیری</span>
            <h2 className="text-xl sm:text-2xl font-black text-white">{activeCourse.title}</h2>
          </div>
          <button 
            onClick={() => {
              const nextLesson = activeCourse.lessons.find(l => !l.completed) || activeCourse.lessons[0];
              onStartLesson?.(activeCourse.id, nextLesson.id);
            }}
            className="bg-[#7C3AED] hover:bg-[#0F172A] text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-[#7C3AED]/40 flex items-center gap-2 transition-all"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>ادامه یادگیری درس بعدی</span>
          </button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm font-semibold">
            <span className="text-slate-300">پیشرفت کل دوره</span>
            <span className="text-[#C084FC]">{progressPercent}%</span>
          </div>
          <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden p-0.5 border border-slate-700">
            <div 
              className="bg-gradient-to-r from-[#7C3AED] to-[#C084FC] h-full rounded-full transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Lessons checklist preview */}
        <div className="space-y-3 pt-4 border-t border-slate-800">
          <h3 className="text-sm font-bold text-white mb-3">چک‌لیست دروس و تمرین‌ها:</h3>
          <div className="space-y-2.5">
            {activeCourse.lessons.map((lesson, idx) => (
              <div 
                key={lesson.id}
                onClick={() => onStartLesson?.(activeCourse.id, lesson.id)}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                  lesson.completed 
                    ? 'bg-slate-800/40 border-emerald-500/30 text-slate-300' 
                    : 'bg-slate-800/80 border-[#7C3AED]/30 text-white hover:border-[#7C3AED]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                    lesson.completed ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-[#7C3AED]/20 text-[#0F172A] border border-[#7C3AED]/40'
                  }`}>
                    {lesson.completed ? <Check className="w-4 h-4" /> : idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{lesson.title}</h4>
                    <span className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-[#C084FC]" /> {lesson.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                    lesson.completed ? 'bg-emerald-500/10 text-emerald-400' : 'bg-[#7C3AED]/20 text-[#0F172A]'
                  }`}>
                    {lesson.completed ? 'تکمیل شده' : 'آماده تماشا'}
                  </span>
                  <ChevronLeft className="w-4 h-4 text-slate-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// LESSON PLAYER VIEW
// -----------------------------------------------------------------------------
function LessonPlayer({ course = {}, currentLesson = {}, onSelectLesson, onToggleLesson, onBack, showToast }: { 
  course: Course;
  currentLesson: Lesson;
  onSelectLesson: (lId: string) => void;
  onToggleLesson: (cId: string, lId: string) => void;
  onBack: () => void;
  showToast: (msg: string) => void;
}) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top back bar */}
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 border border-slate-700 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به داشبورد</span>
        </button>

        <div className="text-xs text-slate-400 flex items-center gap-2">
          <span>دوره:</span>
          <strong className="text-white">{course.title}</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main video and lesson details (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Video Player Simulation */}
          <div className="bg-slate-900 border border-[#7C3AED]/40 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="aspect-video bg-black relative flex items-center justify-center group">
              <video 
                key={currentLesson.id}
                controls 
                autoPlay
                className="w-full h-full object-cover"
                poster={course.coverImage}
              >
                <source src={currentLesson.videoUrl} type="video/mp4" />
                مرورگر شما پخش ویدیو را پشتیبانی نمی‌کند.
              </video>
            </div>

            <div className="p-6 bg-slate-900/90 border-t border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-[#C084FC] mb-1">جلسه آموزشی</div>
                  <h1 className="text-xl sm:text-2xl font-black text-white">{currentLesson.title}</h1>
                </div>

                <button 
                  onClick={() => onToggleLesson?.(course.id, currentLesson.id)}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 shadow-lg transition-all ${
                    currentLesson.completed 
                      ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30' 
                      : 'bg-[#7C3AED] hover:bg-[#0F172A] text-white shadow-[#7C3AED]/40'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{currentLesson.completed ? 'تکمیل شد (تغییر وضعیت)' : 'علامت‌گذاری به عنوان تکمیل شده'}</span>
                </button>
              </div>

              <div className="bg-slate-800/60 p-4 rounded-2xl border border-slate-700/80 text-sm text-slate-300 space-y-2">
                <h4 className="font-bold text-white flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#C084FC]" />
                  <span>خلاصه و نکات کلیدی درس:</span>
                </h4>
                <p className="leading-relaxed text-slate-300">{currentLesson.summary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar lessons list (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-slate-900/90 border border-[#7C3AED]/30 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#C084FC]" />
              <span>فهرست دروس این دوره</span>
            </h3>

            <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
              {course.lessons.map((lesson, idx) => {
                const isSelected = lesson.id === currentLesson.id;
                return (
                  <div 
                    key={lesson.id}
                    onClick={() => onSelectLesson?.(lesson.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected 
                        ? 'bg-[#7C3AED]/20 border-[#7C3AED] text-white' 
                        : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:border-[#7C3AED]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${
                        lesson.completed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-300'
                      }`}>
                        {lesson.completed ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-xs line-clamp-1">{lesson.title}</h4>
                        <span className="text-[11px] text-slate-400">{lesson.duration}</span>
                      </div>
                    </div>

                    {isSelected && <Play className="w-3.5 h-3.5 text-[#C084FC] fill-current shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// -----------------------------------------------------------------------------
// PRICING PAGE
// -----------------------------------------------------------------------------
function PricingPage({ onSelectPlan }: { onSelectPlan: (plan: any) => void }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#7C3AED]/20 border border-[#7C3AED]/40 text-[#0F172A] text-xs font-bold">
          <Sparkles className="w-4 h-4" />
          <span>تعرفه‌های اشتراک باروین آکادمی</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">سرمایه‌گذاری روی آینده بدون کد</h1>
        <p className="text-slate-400 text-sm sm:text-base">
          مناسب برای سارا (مدیر بازاریابی) و علی (مدیر محصول)؛ دسترسی نامحدود به تمامی دوره‌ها و ایجنت‌های وایب کدینگ.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
        {PRICING_PLANS.map(plan => (
          <div 
            key={plan.id}
            className={`bg-slate-900/90 rounded-3xl p-8 border flex flex-col justify-between relative shadow-2xl transition-all hover:border-[#7C3AED] ${
              plan.recommended ? 'border-[#7C3AED] ring-2 ring-[#7C3AED]/50 bg-gradient-to-b from-[#7C3AED]/15 via-slate-900 to-slate-900' : 'border-[#7C3AED]/30'
            }`}
          >
            {plan.recommended && (
              <div className="absolute -top-4 right-1/2 transform translate-x-1/2 bg-[#7C3AED] text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg shadow-[#7C3AED]/50">
                پیشنهاد ویژه علی 🔥
              </div>
            )}

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{plan.description}</p>
              </div>

              <div className="py-4 border-y border-slate-800">
                <span className="text-3xl sm:text-4xl font-black text-white">{(plan.priceToman ?? 0).toLocaleString('fa-IR')}</span>
                <span className="text-xs text-slate-400 mr-2">تومان / {plan.period}</span>
              </div>

              <ul className="space-y-3.5 text-sm text-slate-300">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="w-5 h-5 text-[#C084FC] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => onSelectPlan?.(plan)}
                className={`w-full py-4 rounded-2xl font-bold text-sm shadow-xl transition-all flex items-center justify-center gap-2 ${
                  plan.recommended 
                    ? 'bg-[#7C3AED] hover:bg-[#0F172A] text-white shadow-[#7C3AED]/50' 
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-[#7C3AED]/40'
                }`}
              >
                <span>انتخاب و خرید اشتراک</span>
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
