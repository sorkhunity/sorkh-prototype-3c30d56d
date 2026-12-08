import OrganizationServices from "./components/OrganizationServices";
import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  LayoutDashboard,
  CheckSquare,
  DollarSign,
  TrendingUp,
  Settings,
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  MoreVertical,
  CheckCircle2,
  Clock,
  AlertCircle,
  Trash2,
  Edit,
  User,
  Shield,
  Sparkles,
  ChevronRight,
  Menu,
  X,
  Building,
  Briefcase,
  HelpCircle,
  Check,
  Zap,
  Globe,
  Bell,
  Activity,
  Calendar,
  Layers,
  ChevronDown
} from "lucide-react";
import { ItemRecord, ItemStatus, ItemPriority, AuditEvent, UserProfile, ChecklistStep } from "./types";

export default function App() {
  const [currentTab, setCurrentTab] = useState<"dashboard" | "items" | "checklist" | "pricing" | "audit">("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [items, setItems] = useState<ItemRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditEvent[]>([]);
  const [checklist, setChecklist] = useState<ChecklistStep[]>([
    { id: "1", title: "تکمیل پروفایل سازمانی و تنظیمات برند", description: "نام شرکت و اطلاعات پایه را وارد کنید", completed: true },
    { id: "2", title: "تعریف اولین پروژه یا آیتم کاری", description: "اولین آیتم خود را در سیستم ثبت کنید", completed: false },
    { id: "3", title: "دعوت از اعضای تیم و تعیین نقش‌ها", description: "همکاران خود را به فضای کاری اضافه کنید", completed: false },
    { id: "4", title: "بررسی گزارشات مالی و بودجه‌بندی", description: "گزارش پیشرفت و هزینه‌ها را مشاهده کنید", completed: false },
  ]);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    id: "user-1",
    name: "سارا احمدی",
    role: "owner",
    email: "sara.ahmadi@company.ir",
    avatar: "SA"
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"created_at" | "budget" | "title">("created_at");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ItemRecord | null>(null);
  const [formTitle, setFormTitle] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formCategory, setFormCategory] = useState("توسعه نرم‌افزار");
  const [formStatus, setFormStatus] = useState<ItemStatus>("active");
  const [formPriority, setFormPriority] = useState<ItemPriority>("medium");
  const [formAssignee, setFormAssignee] = useState("سارا احمدی");
  const [formBudget, setFormBudget] = useState("15000000");
  const [formDeadline, setFormDeadline] = useState("1404/03/15");
  const [formProgress, setFormProgress] = useState("25");

  // AI Assistant Modal
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        setLoading(true);
        // seed if empty
        const existing = await db.query("item_records", { limit: 1 });
        if (existing.rows.length === 0) {
          await db.insert("item_records", {
            title: "طراحی رابط کاربری پلتفرم ابری",
            description: "بازطراحی صفحات داشبورد و مدیریت پروژه با پالت رنگی جدید",
            category: "طراحی محصول",
            status: "active",
            priority: "high",
            assignee: "سارا احمدی",
            budget: 45000000,
            deadline: "1404/02/30",
            progress: 65,
          });
          await db.insert("item_records", {
            title: "بهینه‌سازی پایگاه داده و کوئری‌ها",
            description: "افزایش سرعت پاسخگویی سرور و ایندکس‌گذاری جداول کلیدی",
            category: "فنی و زیرساخت",
            status: "pending",
            priority: "medium",
            assignee: "رضا کریمی",
            budget: 28000000,
            deadline: "1404/03/10",
            progress: 30,
          });
          await db.insert("item_records", {
            title: "تدوین استراتژی بازاریابی دیجیتال",
            description: "کمپین معرفی محصول جدید در شبکه‌های اجتماعی و گوگل",
            category: "بازاریابی",
            status: "completed",
            priority: "high",
            assignee: "مینا رضایی",
            budget: 60000000,
            deadline: "1404/01/25",
            progress: 100,
          });
        }

        const res = await db.query("item_records", {
          sort: { field: "created_at", dir: "desc" },
          limit: 100
        });
        if (isMounted) setItems(res.rows as ItemRecord[]);

        const audits = await db.query("audit_events", {
          sort: { field: "created_at", dir: "desc" },
          limit: 50
        });
        if (isMounted) setAuditLogs(audits.rows as AuditEvent[]);
      } catch (err) {
        console.error(err);
        if (isMounted) setError("خطا در بارگذاری اطلاعات از پایگاه داده.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadData();

    const unsubItems = db.subscribe("item_records", async () => {
      const res = await db.query("item_records", { sort: { field: "created_at", dir: "desc" }, limit: 100 });
      setItems(res.rows as ItemRecord[]);
    });

    const unsubAudits = db.subscribe("audit_events", async () => {
      const res = await db.query("audit_events", { sort: { field: "created_at", dir: "desc" }, limit: 50 });
      setAuditLogs(res.rows as AuditEvent[]);
    });

    return () => {
      isMounted = false;
      unsubItems();
      unsubAudits();
    };
  }, []);

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim()) {
      showToast("لطفاً عنوان را وارد کنید.");
      return;
    }

    try {
      const payload = {
        title: formTitle,
        description: formDesc,
        category: formCategory,
        status: formStatus,
        priority: formPriority,
        assignee: formAssignee,
        budget: Number(formBudget) || 0,
        deadline: formDeadline,
        progress: Number(formProgress) || 0,
      };

      if (editingItem) {
        await db.update("item_records", editingItem.id, payload);
        await db.insert("audit_events", {
          entity_id: editingItem.id,
          action: "update",
          description: `ویرایش آیتم: ${formTitle}`,
          actor_name: userProfile.name,
        });
        showToast("آیتم با موفقیت ویرایش شد.");
      } else {
        const created = await db.insert("item_records", payload);
        await db.insert("audit_events", {
          entity_id: created?.id || "new",
          action: "create",
          description: `ایجاد آیتم جدید: ${formTitle}`,
          actor_name: userProfile.name,
        });
        showToast("آیتم جدید با موفقیت ثبت شد.");
        // Complete checklist step 2 if not done
        setChecklist(prev => prev.map(s => s.id === "2" ? { ...s, completed: true } : s));
      }

      setIsModalOpen(false);
      setEditingItem(null);
      resetForm();
    } catch (err) {
      console.error(err);
      showToast("خطا در ذخیره اطلاعات.");
    }
  };

  const resetForm = () => {
    setFormTitle("");
    setFormDesc("");
    setFormCategory("توسعه نرم‌افزار");
    setFormStatus("active");
    setFormPriority("medium");
    setFormAssignee(userProfile.name);
    setFormBudget("20000000");
    setFormDeadline("1404/04/01");
    setFormProgress("0");
  };

  const openCreateModal = () => {
    setEditingItem(null);
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (item: ItemRecord) => {
    setEditingItem(item);
    setFormTitle(item.title);
    setFormDesc(item.description);
    setFormCategory(item.category);
    setFormStatus(item.status);
    setFormPriority(item.priority);
    setFormAssignee(item.assignee);
    setFormBudget(String(item.budget));
    setFormDeadline(item.deadline);
    setFormProgress(String(item.progress));
    setIsModalOpen(true);
  };

  const handleDeleteItem = async (id: string, title: string) => {
    if (!window.confirm(`آیا از حذف آیتم "${title}" اطمینان دارید؟`)) return;
    try {
      await db.remove("item_records", id);
      await db.insert("audit_events", {
        entity_id: id,
        action: "delete",
        description: `حذف آیتم: ${title}`,
        actor_name: userProfile.name,
      });
      showToast("آیتم با موفقیت حذف شد.");
    } catch (err) {
      console.error(err);
      showToast("خطا در حذف آیتم.");
    }
  };

  const handleAskAI = async () => {
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setAiResponse("");
    try {
      const res = await ai.generate(
        `شما دستیار هوشمند سازمانی هستید. به زبان فارسی روان، دقیق و حرفه‌ای پاسخ دهید. پرسش کاربر: ${aiPrompt}`
      );
      setAiResponse(res || "پاسخی دریافت نشد.");
    } catch (err) {
      console.error(err);
      setAiResponse("متأسفانه ارتباط با هوش مصنوعی برقرار نشد. لطفاً دوباره تلاش کنید.");
    } finally {
      setAiLoading(false);
    }
  };

  const filteredItems = useMemo(() => {
    let result = [...items];
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        i => i.title.toLowerCase().includes(q) || i.description.toLowerCase().includes(q) || i.category.toLowerCase().includes(q) || i.assignee.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") {
      result = result.filter(i => i.status === statusFilter);
    }
    if (priorityFilter !== "all") {
      result = result.filter(i => i.priority === priorityFilter);
    }

    result.sort((a, b) => {
      let valA: any = a[sortBy];
      let valB: any = b[sortBy];
      if (sortBy === "title") {
        return sortDir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortDir === "asc" ? valA - valB : valB - valA;
    });

    return result;
  }, [items, searchQuery, statusFilter, priorityFilter, sortBy, sortDir]);

  const totalBudget = useMemo(() => items.reduce((acc, i) => acc + (i.budget || 0), 0), [items]);
  const completedCount = useMemo(() => items.filter(i => i.status === "completed").length, [items]);
  const activeCount = useMemo(() => items.filter(i => i.status === "active").length, [items]);

  return (
    <div dir="rtl" className="min-h-dvh flex flex-col md:flex-row bg-[#7C3AED]/10 text-[#0F172A] font-sans">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 start-6 z-50 bg-[#0F172A] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 border border-[#C084FC]/30 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#C084FC]" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#7C3AED] text-white shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center font-bold text-lg border border-white/20">
            س
          </div>
          <div>
            <h1 className="font-bold text-base">سامانه مدیریت ابری</h1>
            <p className="text-xs text-white/80">فضای کاری پیشرفته</p>
          </div>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="منو"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 start-0 z-40 w-72 bg-[#C084FC] text-[#0F172A] border-e border-[#0F172A]/10 flex flex-col transition-transform duration-300 md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-6 border-b border-[#0F172A]/10 hidden md:flex items-center gap-3 bg-[#7C3AED] text-white">
          <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center font-bold text-xl shadow-inner border border-white/20">
            س
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-tight">سامانه ابری سازمانی</h1>
            <p className="text-xs text-white/80">مدیریت هوشمند پروژه‌ها</p>
          </div>
        </div>

        <div className="p-4 border-b border-[#0F172A]/10 bg-white/40 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#7C3AED] text-white font-bold flex items-center justify-center shadow">
            {userProfile.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-sm truncate">{userProfile.name}</h3>
            <p className="text-xs text-[#0F172A]/70 truncate">{userProfile.email}</p>
          </div>
          <span className="text-[10px] bg-[#7C3AED] text-white px-2 py-0.5 rounded-full font-medium">
            مدیر کل
          </span>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <button
            onClick={() => { setCurrentTab("dashboard"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
              currentTab === "dashboard"
                ? "bg-[#7C3AED] text-white shadow-lg shadow-[#7C3AED]/30"
                : "text-[#0F172A] hover:bg-white/60"
            }`}
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>داشبورد مدیریت</span>
          </button>

          <button
            onClick={() => { setCurrentTab("items"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
              currentTab === "items"
                ? "bg-[#7C3AED] text-white shadow-lg shadow-[#7C3AED]/30"
                : "text-[#0F172A] hover:bg-white/60"
            }`}
          >
            <Briefcase className="w-5 h-5" />
            <span>آیتم‌ها و پروژه‌ها</span>
            {items.length > 0 && (
              <span className="ms-auto bg-[#0F172A]/10 text-[#0F172A] px-2 py-0.5 rounded-full text-xs font-bold">
                {items.length}
              </span>
            )}
          </button>

          <button
            onClick={() => { setCurrentTab("checklist"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
              currentTab === "checklist"
                ? "bg-[#7C3AED] text-white shadow-lg shadow-[#7C3AED]/30"
                : "text-[#0F172A] hover:bg-white/60"
            }`}
          >
            <CheckSquare className="w-5 h-5" />
            <span>راهنمای راه‌اندازی</span>
            <span className="ms-auto bg-green-500/20 text-green-800 px-2 py-0.5 rounded-full text-xs font-bold">
              {checklist.filter(c => c.completed).length}/{checklist.length}
            </span>
          </button>

          <button
            onClick={() => { setCurrentTab("pricing"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
              currentTab === "pricing"
                ? "bg-[#7C3AED] text-white shadow-lg shadow-[#7C3AED]/30"
                : "text-[#0F172A] hover:bg-white/60"
            }`}
          >
            <DollarSign className="w-5 h-5" />
            <span>تعرفه‌ها و اشتراک</span>
          </button>

          <button
            onClick={() => { setCurrentTab("audit"); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all ${
              currentTab === "audit"
                ? "bg-[#7C3AED] text-white shadow-lg shadow-[#7C3AED]/30"
                : "text-[#0F172A] hover:bg-white/60"
            }`}
          >
            <Activity className="w-5 h-5" />
            <span>تاریخچه و رویدادها</span>
          </button>
        </nav>

        <div className="p-4 border-t border-[#0F172A]/10 bg-white/30">
          <button
            onClick={() => setAiModalOpen(true)}
            className="w-full flex items-center justify-center gap-2 bg-[#0F172A] text-white py-3 px-4 rounded-xl font-medium text-sm hover:bg-[#0F172A]/90 shadow-md transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#C084FC]" />
            <span>دستیار هوشمند هوش مصنوعی</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ms-72 flex flex-col min-h-dvh bg-white/80">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-[#0F172A]/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED] animate-pulse"></span>
            <h2 className="font-bold text-lg text-[#0F172A]">
              {currentTab === "dashboard" && "داشبورد مدیریت و آمار کلیدی"}
              {currentTab === "items" && "مدیریت پروژه‌ها و آیتم‌ها"}
              {currentTab === "checklist" && "چک‌لیست راه‌اندازی سریع سامانه"}
              {currentTab === "pricing" && "تعرفه‌ها و طرح‌های اشتراک سازمانی"}
              {currentTab === "audit" && "گزارش فعالیت‌ها و تاریخچه رویدادها"}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setAiModalOpen(true)}
              className="hidden sm:flex items-center gap-2 bg-[#7C3AED]/10 text-[#7C3AED] hover:bg-[#7C3AED]/20 px-3 py-2 rounded-xl text-sm font-bold transition-colors border border-[#7C3AED]/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>هوش مصنوعی</span>
            </button>
            <button
              onClick={openCreateModal}
              className="flex items-center gap-2 bg-[#0F172A] text-white hover:bg-[#0F172A]/90 px-4 py-2 rounded-xl text-sm font-bold shadow-md transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>افزودن آیتم جدید</span>
            </button>
          </div>
        <OrganizationServices business={"آموزش وایب کدینگ"} />
</header>

        {/* Dynamic View Content */}
        <div className="flex-1 p-6 md:p-8 overflow-y-auto">
          {loading ? (
            <div className="space-y-6 animate-pulse">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-32 bg-[#C084FC]/20 rounded-2xl"></div>
                ))}
              </div>
              <div className="h-96 bg-[#C084FC]/10 rounded-2xl"></div>
            </div>
          ) : error ? (
            <div className="p-8 bg-red-50 border border-red-200 rounded-2xl text-center space-y-4">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
              <p className="text-red-700 font-medium">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="px-5 py-2 bg-red-600 text-white rounded-xl text-sm font-bold hover:bg-red-700 transition-colors"
              >
                تلاش مجدد
              </button>
            </div>
          ) : (
            <>
              {/* DASHBOARD VIEW */}
              {currentTab === "dashboard" && (
                <div className="space-y-8 animate-fade-in">
                  {/* Hero banner */}
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#7C3AED] to-[#C084FC] text-white p-8 shadow-xl">
                    <div className="absolute -left-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
                    <div className="relative z-10 max-w-2xl space-y-4">
                      <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white border border-white/30">
                        <Zap className="w-3.5 h-3.5 text-yellow-300" />
                        <span>سیستم هوشمند مدیریت سازمانی</span>
                      </div>
                      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                        خوش آمدید، {userProfile.name}
                      </h1>
                      <p className="text-white/90 text-sm md:text-base leading-relaxed">
                        سامانه ابری شما با موفقیت فعال شد. در این داشبورد می‌توانید وضعیت کلیدی پروژه‌ها، بودجه‌ها و پیشرفت تیم را به صورت لحظه‌ای رصد کنید.
                      </p>
                      <div className="flex flex-wrap gap-3 pt-2">
                        <button
                          onClick={openCreateModal}
                          className="bg-[#0F172A] text-white hover:bg-[#0F172A]/90 px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg transition-all flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" />
                          <span>ثبت پروژه جدید</span>
                        </button>
                        <button
                          onClick={() => setCurrentTab("items")}
                          className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30 px-5 py-2.5 rounded-xl font-bold text-sm transition-all"
                        >
                          مشاهده لیست پروژه‌ها
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* KPI Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#0F172A]/10 space-y-3 relative overflow-hidden group hover:shadow-md transition-all">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[#0F172A]/70">کل پروژه‌ها و آیتم‌ها</span>
                        <div className="w-10 h-10 rounded-2xl bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center font-bold">
                          <Layers className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="text-3xl font-extrabold text-[#0F172A]">{items.length}</div>
                      <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>+۱۸٪ رشد نسبت به ماه گذشته</span>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#0F172A]/10 space-y-3 relative overflow-hidden group hover:shadow-md transition-all">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[#0F172A]/70">پروژه‌های فعال</span>
                        <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold">
                          <Clock className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="text-3xl font-extrabold text-[#0F172A]">{activeCount}</div>
                      <div className="flex items-center gap-1.5 text-xs text-amber-600 font-bold">
                        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                        <span>در حال جریان و پیگیری</span>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#0F172A]/10 space-y-3 relative overflow-hidden group hover:shadow-md transition-all">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[#0F172A]/70">تکمیل‌شده</span>
                        <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="text-3xl font-extrabold text-[#0F172A]">{completedCount}</div>
                      <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold">
                        <span>{items.length ? Math.round((completedCount / items.length) * 100) : 0}% نرخ موفقیت کل</span>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#0F172A]/10 space-y-3 relative overflow-hidden group hover:shadow-md transition-all">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[#0F172A]/70">مجموع بودجه (تومان)</span>
                        <div className="w-10 h-10 rounded-2xl bg-[#7C3AED]/10 text-[#7C3AED] flex items-center justify-center font-bold">
                          <DollarSign className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="text-2xl font-extrabold text-[#0F172A]" dir="ltr">
                        {(totalBudget ?? 0).toLocaleString()} <span className="text-xs font-normal text-[#0F172A]/60">تومان</span>
                      </div>
                      <div className="text-xs text-[#0F172A]/70">بر اساس تمام آیتم‌های ثبت‌شده</div>
                    </div>
                  </div>

                  {/* Getting started progress checklist preview */}
                  <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-[#0F172A]/10 space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-bold text-[#0F172A]">چک‌لیست راه‌اندازی سریع سامانه</h3>
                        <p className="text-xs text-[#0F172A]/70 mt-1">برای استفاده حداکثری از امکانات ابری، مراحل زیر را تکمیل کنید</p>
                      </div>
                      <button
                        onClick={() => setCurrentTab("checklist")}
                        className="text-xs font-bold text-[#7C3AED] hover:underline flex items-center gap-1"
                      >
                        <span>مشاهده همه</span>
                        <ChevronRight className="w-4 h-4 rotate-180" />
                      </button>
                    </div>

                    <div className="space-y-3">
                      {checklist.map(step => (
                        <div
                          key={step.id}
                          className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                            step.completed ? "bg-emerald-50/50 border-emerald-200" : "bg-[#7C3AED]/5 border-[#7C3AED]/20"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm ${
                              step.completed ? "bg-emerald-500 text-white" : "bg-[#7C3AED] text-white"
                            }`}>
                              {step.completed ? <Check className="w-4 h-4" /> : step.id}
                            </div>
                            <div>
                              <h4 className={`font-bold text-sm ${step.completed ? "line-through text-[#0F172A]/60" : "text-[#0F172A]"}`}>
                                {step.title}
                              </h4>
                              <p className="text-xs text-[#0F172A]/70">{step.description}</p>
                            </div>
                          </div>
                          <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                            step.completed ? "bg-emerald-100 text-emerald-800" : "bg-[#7C3AED]/20 text-[#7C3AED]"
                          }`}>
                            {step.completed ? "تکمیل شده" : "در انتظار"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent items list preview */}
                  <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-[#0F172A]/10 space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-[#0F172A]">آخرین آیتم‌ها و پروژه‌ها</h3>
                      <button
                        onClick={() => setCurrentTab("items")}
                        className="text-xs font-bold text-[#7C3AED] hover:underline"
                      >
                        مدیریت کامل لیست
                      </button>
                    </div>

                    {items.length === 0 ? (
                      <div className="text-center py-12 text-[#0F172A]/60">
                        <p>هیچ آیتمی ثبت نشده است.</p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-right border-collapse">
                          <thead>
                            <tr className="border-b border-[#0F172A]/10 text-xs text-[#0F172A]/60 uppercase">
                              <th className="py-3 px-4 font-bold">عنوان پروژه</th>
                              <th className="py-3 px-4 font-bold">دسته‌بندی</th>
                              <th className="py-3 px-4 font-bold">وضعیت</th>
                              <th className="py-3 px-4 font-bold">مسئول</th>
                              <th className="py-3 px-4 font-bold">بودجه (تومان)</th>
                              <th className="py-3 px-4 font-bold text-left">عملیات</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#0F172A]/5 text-sm">
                            {items.slice(0, 5).map(item => (
                              <tr key={item.id} className="hover:bg-[#7C3AED]/5 transition-colors">
                                <td className="py-4 px-4 font-bold text-[#0F172A]">{item.title}</td>
                                <td className="py-4 px-4 text-[#0F172A]/80">{item.category}</td>
                                <td className="py-4 px-4">
                                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                                    item.status === "completed" ? "bg-emerald-100 text-emerald-800" :
                                    item.status === "active" ? "bg-amber-100 text-amber-800" :
                                    item.status === "pending" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                                  }`}>
                                    {item.status === "completed" && "تکمیل شده"}
                                    {item.status === "active" && "فعال"}
                                    {item.status === "pending" && "در انتظار"}
                                    {item.status === "archived" && "آرشیو"}
                                  </span>
                                </td>
                                <td className="py-4 px-4 text-[#0F172A]/80">{item.assignee}</td>
                                <td className="py-4 px-4 font-mono font-medium" dir="ltr">{(item.budget || 0).toLocaleString()}</td>
                                <td className="py-4 px-4 text-left">
                                  <div className="flex items-center justify-end gap-2">
                                    <button
                                      onClick={() => openEditModal(item)}
                                      className="p-2 text-[#0F172A]/70 hover:text-[#7C3AED] hover:bg-[#7C3AED]/10 rounded-lg transition-colors"
                                      aria-label="ویرایش"
                                    >
                                      <Edit className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteItem(item.id, item.title)}
                                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                      aria-label="حذف"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ITEMS & PROJECTS VIEW */}
              {currentTab === "items" && (
                <div className="space-y-6 animate-fade-in">
                  {/* Filters and search header */}
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-[#0F172A]/10 space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="relative flex-1">
                        <Search className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#0F172A]/40" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={e => setSearchQuery(e.target.value)}
                          placeholder="جستجو بر اساس عنوان، توضیحات، دسته‌بندی یا مسئول..."
                          className="w-full ps-12 pe-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED] transition-colors"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <select
                          value={statusFilter}
                          onChange={e => setStatusFilter(e.target.value)}
                          className="px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm font-medium focus:outline-none focus:border-[#7C3AED]"
                        >
                          <option value="all">همه وضعیت‌ها</option>
                          <option value="active">فعال</option>
                          <option value="pending">در انتظار</option>
                          <option value="completed">تکمیل شده</option>
                          <option value="archived">آرشیو</option>
                        </select>

                        <select
                          value={priorityFilter}
                          onChange={e => setPriorityFilter(e.target.value)}
                          className="px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm font-medium focus:outline-none focus:border-[#7C3AED]"
                        >
                          <option value="all">همه اولویت‌ها</option>
                          <option value="high">فوری و مهم</option>
                          <option value="medium">متوسط</option>
                          <option value="low">عادی</option>
                        </select>

                        <button
                          onClick={openCreateModal}
                          className="bg-[#0F172A] text-white px-5 py-3 rounded-2xl font-bold text-sm hover:bg-[#0F172A]/90 shadow-md transition-all flex items-center gap-2"
                        >
                          <Plus className="w-4 h-4" />
                          <span>افزودن آیتم</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Items List */}
                  {filteredItems.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center border border-[#0F172A]/10 space-y-4">
                      <div className="w-16 h-16 bg-[#7C3AED]/10 text-[#7C3AED] rounded-full flex items-center justify-center mx-auto">
                        <Briefcase className="w-8 h-8" />
                      </div>
                      <h3 className="font-bold text-lg text-[#0F172A]">هیچ آیتمی یافت نشد</h3>
                      <p className="text-sm text-[#0F172A]/70 max-w-md mx-auto">
                        با توجه به فیلترهای اعمال شده یا جستجوی شما، نتیجه‌ای یافت نشد. می‌توانید آیتم جدیدی اضافه کنید.
                      </p>
                      <button
                        onClick={openCreateModal}
                        className="px-6 py-3 bg-[#7C3AED] text-white rounded-2xl font-bold text-sm hover:bg-[#7C3AED]/90 transition-all inline-flex items-center gap-2 shadow-md"
                      >
                        <Plus className="w-4 h-4" />
                        <span>ثبت اولین پروژه</span>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredItems.map(item => (
                        <div
                          key={item.id}
                          className="bg-white rounded-3xl p-6 border border-[#0F172A]/10 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-[#7C3AED] bg-[#7C3AED]/10 px-3 py-1 rounded-full">
                                {item.category}
                              </span>
                              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                                item.status === "completed" ? "bg-emerald-100 text-emerald-800" :
                                item.status === "active" ? "bg-amber-100 text-amber-800" :
                                item.status === "pending" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"
                              }`}>
                                {item.status === "completed" && "تکمیل شده"}
                                {item.status === "active" && "فعال"}
                                {item.status === "pending" && "در انتظار"}
                                {item.status === "archived" && "آرشیو"}
                              </span>
                            </div>

                            <h3 className="font-bold text-lg text-[#0F172A] group-hover:text-[#7C3AED] transition-colors">
                              {item.title}
                            </h3>

                            <p className="text-xs text-[#0F172A]/70 line-clamp-2 leading-relaxed">
                              {item.description || "بدون توضیحات تکمیلی..."}
                            </p>
                          </div>

                          <div className="space-y-3 pt-3 border-t border-[#0F172A]/10">
                            <div className="flex items-center justify-between text-xs text-[#0F172A]/70">
                              <span>مسئول: <strong className="text-[#0F172A]">{item.assignee}</strong></span>
                              <span>مهلت: <strong className="text-[#0F172A]" dir="ltr">{item.deadline}</strong></span>
                            </div>

                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-xs">
                                <span className="text-[#0F172A]/70">پیشرفت پروژه</span>
                                <span className="font-bold text-[#0F172A]">{item.progress}%</span>
                              </div>
                              <div className="w-full h-2 bg-[#7C3AED]/10 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-[#7C3AED] rounded-full transition-all duration-500"
                                  style={{ width: `${item.progress}%` }}
                                ></div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                              <div className="font-mono text-sm font-extrabold text-[#0F172A]" dir="ltr">
                                {(item.budget || 0).toLocaleString()} <span className="text-xs font-normal text-[#0F172A]/60">تومان</span>
                              </div>

                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => openEditModal(item)}
                                  className="p-2 text-[#0F172A]/70 hover:text-[#7C3AED] hover:bg-[#7C3AED]/10 rounded-xl transition-colors"
                                  aria-label="ویرایش"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleDeleteItem(item.id, item.title)}
                                  className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                                  aria-label="حذف"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* CHECKLIST VIEW */}
              {currentTab === "checklist" && (
                <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#0F172A]/10 space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xl font-extrabold text-[#0F172A]">چک‌لیست راه‌اندازی و استقرار</h3>
                        <p className="text-xs text-[#0F172A]/70 mt-1">با تکمیل این مراحل، سامانه شما به حداکثر بهره‌وری خواهد رسید</p>
                      </div>
                      <div className="text-center bg-[#7C3AED]/10 px-4 py-2 rounded-2xl border border-[#7C3AED]/20">
                        <span className="text-xl font-black text-[#7C3AED]">
                          {Math.round((checklist.filter(c => c.completed).length / checklist.length) * 100)}%
                        </span>
                        <div className="text-[10px] text-[#0F172A]/70">تکمیل شده</div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {checklist.map(step => (
                        <div
                          key={step.id}
                          onClick={() => {
                            setChecklist(prev => prev.map(s => s.id === step.id ? { ...s, completed: !s.completed } : s));
                            showToast("وضعیت مرحله به‌روزرسانی شد.");
                          }}
                          className={`flex items-start gap-4 p-5 rounded-2xl border cursor-pointer transition-all ${
                            step.completed
                              ? "bg-emerald-50/50 border-emerald-200"
                              : "bg-white hover:border-[#7C3AED] border-[#0F172A]/10 shadow-sm"
                          }`}
                        >
                          <div className={`w-7 h-7 mt-0.5 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0 ${
                            step.completed ? "bg-emerald-500 text-white" : "bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/30"
                          }`}>
                            {step.completed ? <Check className="w-4 h-4" /> : step.id}
                          </div>
                          <div className="flex-1 space-y-1">
                            <h4 className={`font-bold text-base ${step.completed ? "line-through text-[#0F172A]/60" : "text-[#0F172A]"}`}>
                              {step.title}
                            </h4>
                            <p className="text-xs text-[#0F172A]/70 leading-relaxed">{step.description}</p>
                          </div>
                          <div>
                            <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                              step.completed ? "bg-emerald-100 text-emerald-800" : "bg-[#7C3AED]/10 text-[#7C3AED]"
                            }`}>
                              {step.completed ? "انجام شده" : "کلیک برای تکمیل"}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* PRICING VIEW */}
              {currentTab === "pricing" && (
                <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
                  <div className="text-center space-y-3">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-[#0F172A]">تعرفه‌ها و طرح‌های اشتراک سازمانی</h2>
                    <p className="text-sm text-[#0F172A]/70 max-w-xl mx-auto">
                      متناسب با اندازه و نیاز کسب‌وکار خود، یکی از بسته‌های حرفه‌ای ما را انتخاب کنید.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Basic Plan */}
                    <div className="bg-white rounded-3xl p-8 border border-[#0F172A]/10 shadow-sm flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <span className="text-xs font-bold text-[#7C3AED] bg-[#7C3AED]/10 px-3 py-1 rounded-full">
                          طرح استارتاپی
                        </span>
                        <h3 className="text-xl font-bold text-[#0F172A]">تیم کوچک</h3>
                        <p className="text-xs text-[#0F172A]/70">مناسب برای کسب‌وکارهای نوپا و تیم‌های چابک تا ۵ نفر.</p>
                        <div className="text-2xl font-extrabold text-[#0F172A]" dir="ltr">
                          رایگان <span className="text-xs font-normal text-[#0F172A]/60">همیشه</span>
                        </div>
                        <ul className="space-y-3 text-xs text-[#0F172A]/80 pt-4 border-t border-[#0F172A]/10">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span>تا ۵۰ آیتم و پروژه</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span>دستیار هوش مصنوعی محدود</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span>پشتیبانی انجمن</span>
                          </li>
                        </ul>
                      </div>
                      <button
                        onClick={() => showToast("شما در حال حاضر از این طرح استفاده می‌کنید.")}
                        className="w-full py-3 bg-[#7C3AED]/10 text-[#7C3AED] rounded-2xl font-bold text-sm hover:bg-[#7C3AED]/20 transition-colors"
                      >
                        طرح فعلی شما
                      </button>
                    </div>

                    {/* Pro Plan (Highlighted) */}
                    <div className="bg-gradient-to-b from-[#7C3AED] to-[#C084FC] text-white rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-6 relative transform md:-translate-y-2 border-2 border-white">
                      <div className="absolute -top-3 start-1/2 -translate-x-1/2 bg-[#0F172A] text-white px-4 py-1 rounded-full text-xs font-bold shadow">
                        پیشنهاد ویژه تیم‌ها
                      </div>
                      <div className="space-y-4 pt-2">
                        <span className="text-xs font-bold bg-white/20 text-white px-3 py-1 rounded-full backdrop-blur-md">
                          حرفه‌ای
                        </span>
                        <h3 className="text-2xl font-extrabold">سازمان پیشرفته</h3>
                        <p className="text-xs text-white/90">مناسب برای شرکت‌های در حال رشد با نیازهای مدیریت پیشرفته.</p>
                        <div className="text-3xl font-extrabold" dir="ltr">
                          ۲,۵۰۰,۰۰۰ <span className="text-xs font-normal text-white/80">تومان / ماه</span>
                        </div>
                        <ul className="space-y-3 text-xs text-white/95 pt-4 border-t border-white/20">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-yellow-300" />
                            <span>پروژه‌ها و آیتم‌ها نامحدود</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-yellow-300" />
                            <span>هوش مصنوعی پیشرفته و نامحدود</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-yellow-300" />
                            <span>گزارشات مالی و بودجه‌بندی پیشرفته</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-yellow-300" />
                            <span>پشتیبانی اختصاصی ۲۴/۷</span>
                          </li>
                        </ul>
                      </div>
                      <button
                        onClick={() => showToast("درگاه پرداخت به زودی فعال خواهد شد.")}
                        className="w-full py-3.5 bg-[#0F172A] text-white rounded-2xl font-bold text-sm hover:bg-[#0F172A]/90 shadow-lg transition-all"
                      >
                        ارتقا به طرح حرفه‌ای
                      </button>
                    </div>

                    {/* Enterprise Plan */}
                    <div className="bg-white rounded-3xl p-8 border border-[#0F172A]/10 shadow-sm flex flex-col justify-between space-y-6">
                      <div className="space-y-4">
                        <span className="text-xs font-bold text-[#7C3AED] bg-[#7C3AED]/10 px-3 py-1 rounded-full">
                          سازمانی
                        </span>
                        <h3 className="text-xl font-bold text-[#0F172A]">شرکت‌های بزرگ</h3>
                        <p className="text-xs text-[#0F172A]/70">راهکار اختصاصی با امنیت بالا و سرور اختصاصی.</p>
                        <div className="text-2xl font-extrabold text-[#0F172A]" dir="ltr">
                          تماس بگیرید
                        </div>
                        <ul className="space-y-3 text-xs text-[#0F172A]/80 pt-4 border-t border-[#0F172A]/10">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span>سرور اختصاصی و امن</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span>مدیر اکانت اختصاصی</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            <span>شخصی‌سازی کامل سامانه</span>
                          </li>
                        </ul>
                      </div>
                      <button
                        onClick={() => showToast("درخواست شما ثبت شد؛ کارشناسان ما با شما تماس می‌گیرند.")}
                        className="w-full py-3 bg-[#7C3AED]/10 text-[#7C3AED] rounded-2xl font-bold text-sm hover:bg-[#7C3AED]/20 transition-colors"
                      >
                        تماس با واحد فروش
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* AUDIT / HISTORY VIEW */}
              {currentTab === "audit" && (
                <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#0F172A]/10 space-y-6">
                    <div>
                      <h3 className="text-xl font-extrabold text-[#0F172A]">تاریخچه و رویدادهای سامانه</h3>
                      <p className="text-xs text-[#0F172A]/70 mt-1">تمامی تغییرات، ایجادها و حذف‌ها به صورت خودکار ثبت و قابل ردیابی هستند</p>
                    </div>

                    {auditLogs.length === 0 ? (
                      <div className="text-center py-12 text-[#0F172A]/60">
                        <p>هیچ رویدادی ثبت نشده است.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {auditLogs.map(log => (
                          <div key={log.id} className="flex items-center justify-between p-4 bg-[#7C3AED]/5 rounded-2xl border border-[#0F172A]/10">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center font-bold text-sm">
                                <Activity className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="font-bold text-sm text-[#0F172A]">{log.description}</h4>
                                <p className="text-xs text-[#0F172A]/70">توسط: <strong className="text-[#0F172A]">{log.actor_name}</strong></p>
                              </div>
                            </div>
                            <span className="text-xs font-mono text-[#0F172A]/60" dir="ltr">
                              {new Date(log.created_at || Date.now()).toLocaleTimeString("fa-IR")}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* CREATE / EDIT ITEM MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 md:p-8 space-y-6 border border-[#0F172A]/10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#0F172A]/10 pb-4">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                {editingItem ? "ویرایش آیتم و پروژه" : "ثبت آیتم و پروژه جدید"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-[#0F172A]/50 hover:text-[#0F172A] hover:bg-[#7C3AED]/10 rounded-xl transition-colors"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A]">عنوان پروژه / آیتم *</label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={e => setFormTitle(e.target.value)}
                  placeholder="مثال: طراحی رابط کاربری اپلیکیشن"
                  className="w-full px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A]">توضیحات تکمیلی</label>
                <textarea
                  rows={3}
                  value={formDesc}
                  onChange={e => setFormDesc(e.target.value)}
                  placeholder="جزئیات و اهداف پروژه را شرح دهید..."
                  className="w-full px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED]"
                ></textarea>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0F172A]">دسته‌بندی</label>
                  <select
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED]"
                  >
                    <option value="توسعه نرم‌افزار">توسعه نرم‌افزار</option>
                    <option value="طراحی محصول">طراحی محصول</option>
                    <option value="بازاریابی">بازاریابی</option>
                    <option value="فنی و زیرساخت">فنی و زیرساخت</option>
                    <option value="مالی و اداری">مالی و اداری</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0F172A]">وضعیت</label>
                  <select
                    value={formStatus}
                    onChange={e => setFormStatus(e.target.value as ItemStatus)}
                    className="w-full px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED]"
                  >
                    <option value="active">فعال</option>
                    <option value="pending">در انتظار</option>
                    <option value="completed">تکمیل شده</option>
                    <option value="archived">آرشیو</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0F172A]">اولویت</label>
                  <select
                    value={formPriority}
                    onChange={e => setFormPriority(e.target.value as ItemPriority)}
                    className="w-full px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED]"
                  >
                    <option value="high">فوری و مهم</option>
                    <option value="medium">متوسط</option>
                    <option value="low">عادی</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0F172A]">مسئول پروژه</label>
                  <input
                    type="text"
                    value={formAssignee}
                    onChange={e => setFormAssignee(e.target.value)}
                    className="w-full px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0F172A]">بودجه (تومان)</label>
                  <input
                    type="number"
                    min="0"
                    step="100000"
                    value={formBudget}
                    onChange={e => setFormBudget(e.target.value)}
                    className="w-full px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED]"
                    dir="ltr"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-[#0F172A]">مهلت انجام</label>
                  <input
                    type="text"
                    value={formDeadline}
                    onChange={e => setFormDeadline(e.target.value)}
                    placeholder="1404/03/15"
                    className="w-full px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED]"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A]">پیشرفت پروژه: {formProgress}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formProgress}
                  onChange={e => setFormProgress(e.target.value)}
                  className="w-full accent-[#7C3AED]"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#0F172A]/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-2xl text-sm font-bold text-[#0F172A]/70 hover:bg-[#7C3AED]/10 transition-colors"
                >
                  انصراف
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#0F172A] text-white rounded-2xl text-sm font-bold hover:bg-[#0F172A]/90 shadow-md transition-all"
                >
                  {editingItem ? "ذخیره تغییرات" : "ثبت نهایی"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* AI ASSISTANT MODAL */}
      {aiModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 md:p-8 space-y-6 border border-[#0F172A]/10 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#0F172A]/10 pb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0F172A]">دستیار هوشمند هوش مصنوعی</h3>
              </div>
              <button
                onClick={() => setAiModalOpen(false)}
                className="p-2 text-[#0F172A]/50 hover:text-[#0F172A] hover:bg-[#7C3AED]/10 rounded-xl transition-colors"
                aria-label="بستن"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#0F172A]">سوال یا دستور خود را وارد کنید:</label>
                <textarea
                  rows={3}
                  value={aiPrompt}
                  onChange={e => setAiPrompt(e.target.value)}
                  placeholder="مثال: راهکارهای افزایش بهره‌وری تیم دورکار چیست؟"
                  className="w-full px-4 py-3 bg-[#7C3AED]/5 border border-[#0F172A]/10 rounded-2xl text-sm focus:outline-none focus:border-[#7C3AED]"
                ></textarea>
              </div>

              <button
                onClick={handleAskAI}
                disabled={aiLoading || !aiPrompt.trim()}
                className="w-full py-3 bg-[#7C3AED] text-white rounded-2xl font-bold text-sm hover:bg-[#7C3AED]/90 shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {aiLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>در حال پردازش هوش مصنوعی...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>دریافت پاسخ هوشمند</span>
                  </>
                )}
              </button>

              {aiResponse && (
                <div className="p-5 bg-[#7C3AED]/10 rounded-2xl border border-[#7C3AED]/20 space-y-2">
                  <h4 className="font-bold text-xs text-[#7C3AED]">پاسخ دستیار:</h4>
                  <p className="text-sm text-[#0F172A] whitespace-pre-wrap leading-relaxed">{aiResponse}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
