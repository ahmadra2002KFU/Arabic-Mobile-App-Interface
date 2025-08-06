import { Search, ArrowLeft, ArrowRight, Plus, FileText, Clock, Home, Lightbulb, User, ChevronLeft, Calendar, Bell, Upload, ChevronDown, Check, X } from 'lucide-react';
import { Button } from './components/ui/button';
import { Input } from './components/ui/input';
import { Label } from './components/ui/label';
import { Calendar as CalendarComponent } from './components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './components/ui/popover';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { CategoriesScreen } from './components/CategoriesScreen';
import { useState } from 'react';

type Screen = 'home' | 'suggestions' | 'add' | 'categories' | 'profile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [reminderValue, setReminderValue] = useState('بدون تنبيه');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [showCustomCategoryInput, setShowCustomCategoryInput] = useState(false);
  const [customCategoryValue, setCustomCategoryValue] = useState('');
  const [customCategories, setCustomCategories] = useState<string[]>([]);

  const handleAddCustomCategory = (category: string) => {
    setCustomCategories([...customCategories, category]);
  };

  const HomeScreen = () => (
    <div className="pb-20">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-l from-blue-500 to-green-400 p-4 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <span className="text-sm">🔔</span>
          </div>
          <div className="text-center">
            <h1 className="text-lg font-medium">وفينا</h1>
            <p className="text-xs opacity-90">خدمات تقنية</p>
          </div>
          <Search className="w-6 h-6" />
        </div>
      </div>

      {/* Search and tabs section */}
      <div className="bg-white p-4 shadow-sm">
        <div className="relative mb-4">
          <Input 
            placeholder="البحث عن الخدمات..." 
            className="pr-10 bg-gray-50 border-gray-200"
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2">
          {['الكل', 'المصرف', 'دورة المياه', 'المطبخ', 'غرفة النوم'].map((tab, index) => (
            <button 
              key={tab}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm ${
                index === 0 ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Statistics section */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="text-gray-600 text-sm mb-1">إجمالي الإعراض</h3>
            <p className="text-2xl font-semibold">42</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h3 className="text-gray-600 text-sm mb-1">تنتظر قريبا</h3>
            <p className="text-2xl font-semibold">5</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white p-3 rounded-lg shadow-sm">
            <p className="text-gray-600 text-xs">آخر زيارة</p>
            <p className="text-red-500 text-sm">منذ 4 أيام</p>
          </div>
          <div className="bg-white p-3 rounded-lg shadow-sm">
            <p className="text-gray-600 text-xs">حالة المسبح</p>
            <p className="text-green-500 text-sm">نظيف</p>
          </div>
        </div>

        {/* Yellow banner */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-4 rounded-lg mb-4 text-white">
          <p className="text-sm mb-2">بإمكانك أن تستمع وتتواصل معنا</p>
          <p className="text-lg font-medium">خصوصية</p>
          <Button className="bg-white text-orange-500 hover:bg-gray-100 mt-2 px-6">
            تطبيق الآن
          </Button>
        </div>

        {/* Blue navigation section */}
        <div className="bg-blue-500 text-white p-4 rounded-lg mb-4 flex items-center justify-between">
          <ArrowLeft className="w-5 h-5" />
          <p>تم الحفظ على 3 ذراعين جديدة</p>
          <ArrowRight className="w-5 h-5" />
        </div>

        {/* Content cards */}
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">إعراضك الأخيرة</h3>
              <span className="text-blue-500 text-sm">عرض الكل</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">شهادات لاسلكية</h3>
              <span className="text-blue-500 text-sm">التذكيرات</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <Clock className="w-4 h-4" />
              <span>عرضه اليوم</span>
            </div>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">عمل طبيعي</h3>
              <span className="text-green-600 text-sm">جارٍ معاينة</span>
            </div>
            <div className="space-y-1 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span>الأرشيف -</span>
                <span>الطبخة</span>
              </div>
              <div className="flex items-center gap-2 text-red-500">
                <Clock className="w-4 h-4" />
                <span>تبدأ خلال 9 أيام</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-lg shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-medium">شاشة آي تي توب</h3>
              <span className="text-blue-500 text-sm">التذكيرات</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600 text-sm">
              <FileText className="w-4 h-4" />
              <span>إدارة الدليل</span>
            </div>
          </div>
        </div>

        {/* Categories section */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium">التصنيفات الرئيسية</h3>
            <span className="text-blue-500 text-sm">عرض الكل</span>
          </div>
          
          <div className="grid grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <p className="text-xs">المصرف</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                <div className="w-6 h-6 bg-green-600 rounded"></div>
              </div>
              <p className="text-xs">دورة المياه</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                <div className="w-6 h-6 bg-blue-600 rounded"></div>
              </div>
              <p className="text-xs">المطبخ</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                <div className="w-6 h-6 bg-red-600 rounded"></div>
              </div>
              <p className="text-xs">غرفة النوم</p>
            </div>
          </div>
        </div>

        {/* Action items section */}
        <div className="mt-6 bg-white p-4 rounded-lg shadow-sm mb-4">
          <h3 className="font-medium mb-3">إجراءات سريعة</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                <Search className="w-5 h-5 text-yellow-600" />
              </div>
              <p className="text-xs">بحث متقدم</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                <Plus className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-xs">إضافة عنوان</p>
            </div>
            <div className="text-center">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-xs">تتبع الطلبات</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const SuggestionsScreen = () => (
    <div className="pb-20">
      {/* Top Bar Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <button onClick={() => setCurrentScreen('home')}>
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-lg font-medium">اقتراحات ذكية</h1>
          <Search className="w-6 h-6 text-gray-600" />
        </div>
      </div>

      <div className="p-4">
        {/* Available Ingredients Section */}
        <div className="mb-6">
          <h3 className="font-medium mb-3">المكونات المتوفرة لديك</h3>
          <div className="flex flex-wrap gap-2">
            {['مكرونة', 'ثوم', 'بصل', 'طماطم', 'زيت', 'ريحان', 'جبن بارميزان'].map((ingredient) => (
              <span key={ingredient} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                {ingredient}
              </span>
            ))}
          </div>
        </div>

        {/* Suggested Recipes Section */}
        <div className="mb-6">
          <h3 className="font-medium mb-3">الوصفات المقترحة</h3>
          <div className="space-y-3">
            <div className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-3">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=80&h=80&fit=crop&crop=center"
                alt="مكرونة بصلصة الطماطم"
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h4 className="font-medium">مكرونة بصلصة الطماطم</h4>
                <p className="text-gray-600 text-sm">4 مكونات • 20 دقيقة • سهلة</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-3">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1547592166-23ac45744acd?w=80&h=80&fit=crop&crop=center"
                alt="حساء الطماطم بالثوم"
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h4 className="font-medium">حساء الطماطم بالثوم</h4>
                <p className="text-gray-600 text-sm">5 مكونات • 25 دقيقة • سهلة</p>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm flex items-center gap-3">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1572441713132-51c75654db73?w=80&h=80&fit=crop&crop=center"
                alt="بروسكيتا بالطماطم"
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <h4 className="font-medium">بروسكيتا بالطماطم</h4>
                <p className="text-gray-600 text-sm">6 مكونات • 15 دقيقة • سهلة</p>
              </div>
            </div>
          </div>
        </div>

        {/* Care Routine Section */}
        <div className="mb-6">
          <h3 className="font-medium mb-2">روتين عناية</h3>
          <h4 className="text-gray-600 text-sm mb-3">المنتجات المتوفرة لديك</h4>
          <div className="flex flex-wrap gap-2">
            {['غسول الوجه', 'تونر', 'سيروم فيتامين سي', 'كريم مرطب', 'واقي شمس', 'ماسك طين', 'مقشر'].map((product) => (
              <span key={product} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                {product}
              </span>
            ))}
          </div>
        </div>

        {/* Evening Routine Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <h3 className="font-medium">روتين العناية المسائي</h3>
            <span className="px-2 py-1 bg-blue-500 text-white rounded-full text-xs">مساء</span>
          </div>
          
          <div className="space-y-3">
            {[
              { name: 'غسول الوجه', location: 'غرفة النوم: درج التسريحة' },
              { name: 'تونر', location: 'الحمام: رف العناية' },
              { name: 'سيروم فيتامين سي', location: 'غرفة النوم: درج التسريحة' },
              { name: 'كريم مرطب', location: 'الحمام: رف العناية' }
            ].map((item, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-gray-600 text-sm">{item.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const AddScreen = () => (
    <div className="pb-20">
      {/* Top Header Bar with Gradient */}
      <div className="bg-gradient-to-l from-sky-300 to-emerald-300 p-4 text-white">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => setCurrentScreen('home')}
            className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-lg font-bold text-center">إضافة غرض جديد</h1>
          <div className="w-10"></div>
        </div>
      </div>

      <div className="p-4 bg-gray-100 min-h-screen">
        {/* Upload Section */}
        <div className="mb-6">
          <div className="w-48 h-48 mx-auto border-2 border-dashed border-gray-300 rounded-full flex items-center justify-center bg-white">
            <div className="text-center">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">ضع الغرض هنا</p>
            </div>
          </div>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          {/* Item Name Field */}
          <div>
            <Label className="block mb-2 text-right">اسم الغرض</Label>
            <Input 
              placeholder="مثال: عطر، مستند، كابل"
              className="w-full text-right border-gray-300 bg-white"
            />
          </div>

          {/* Item Location Field */}
          <div>
            <Label className="block mb-2 text-right">مكان الغرض</Label>
            {!showCustomCategoryInput ? (
              <div className="relative">
                <select 
                  value={selectedLocation}
                  onChange={(e) => {
                    if (e.target.value === "إضافة تصنيف آخر") {
                      setShowCustomCategoryInput(true);
                      setSelectedLocation('');
                    } else {
                      setSelectedLocation(e.target.value);
                    }
                  }}
                  className="w-full p-3 text-right border border-gray-300 bg-white rounded-lg appearance-none pr-4 pl-10"
                >
                  <option value="" disabled>اختر مكان الغرض</option>
                  
                  {/* Custom Categories */}
                  {customCategories.length > 0 && (
                    <optgroup label="التصنيفات المخصصة">
                      {customCategories.map((category, index) => (
                        <option key={index} value={category}>{category}</option>
                      ))}
                    </optgroup>
                  )}
                  
                  <optgroup label="غرفة النوم">
                    <option value="غرفة النوم - التسريحة">التسريحة</option>
                    <option value="غرفة النوم - خزانة العناية">خزانة العناية</option>
                    <option value="غرفة النوم - خزانة الأدوية">خزانة الأدوية</option>
                    <option value="غرفة النوم - الخزانة">الخزانة</option>
                  </optgroup>
                  
                  <optgroup label="المطبخ">
                    <option value="المطبخ - الثلاجة">الثلاجة</option>
                    <option value="المطبخ - الرفوف العلوية">الرفوف العلوية</option>
                    <option value="المطبخ - الرفوف السفلية">الرفوف السفلية</option>
                  </optgroup>
                  
                  <option value="مواد التنظيف">مواد التنظيف</option>
                  <option value="المخزن">المخزن</option>
                  <option value="الحمام">الحمام</option>
                  
                  <optgroup label="المكتب">
                    <option value="المكتب - الكتب">الكتب</option>
                    <option value="المكتب - الشهادات">الشهادات</option>
                  </optgroup>
                  
                  <optgroup label="الفواتير">
                    <option value="الفواتير - المشتريات">المشتريات</option>
                    <option value="الفواتير - الشهرية">الشهرية</option>
                    <option value="الفواتير - السنوية">السنوية</option>
                  </optgroup>
                  
                  <optgroup label="قائمة التسوق">
                    <option value="قائمة التسوق - الأغراض المنتهية">الأغراض المنتهية</option>
                    <option value="قائمة التسوق - الأغراض منتهية الصلاحية">الأغراض منتهية الصلاحية</option>
                  </optgroup>
                  
                  <optgroup label="الحقائب">
                    <option value="الحقائب - حقيبة السفر">حقيبة السفر</option>
                    <option value="الحقائب - الحقيبة العادية">الحقيبة العادية</option>
                    <option value="الحقائب - حقيبة المناسبات الخاصة">حقيبة المناسبات الخاصة</option>
                  </optgroup>
                  
                  <option value="المهام">المهام</option>
                  
                  <optgroup label="الرحلات">
                    <option value="الرحلات - محلية">محلية</option>
                    <option value="الرحلات - دولية">دولية</option>
                  </optgroup>
                  
                  <optgroup label="الإلكترونيات">
                    <option value="الإلكترونيات - الشواحن">الشواحن</option>
                    <option value="الإلكترونيات - سماعات الأذن">سماعات الأذن</option>
                    <option value="الإلكترونيات - البطاريات">البطاريات</option>
                    <option value="الإلكترونيات - إكسسوارات الجوال">إكسسوارات الجوال</option>
                  </optgroup>
                  
                  <optgroup label="الأدوية واللوازم الطبية">
                    <option value="الأدوية واللوازم الطبية - الأدوية">الأدوية</option>
                    <option value="الأدوية واللوازم الطبية - أدوات الفحص">أدوات الفحص</option>
                    <option value="الأدوية واللوازم الطبية - الوصفات الطبية">الوصفات الطبية</option>
                  </optgroup>
                  
                  <optgroup label="الملابس الموسمية">
                    <option value="الملابس الموسمية - الشتاء">الشتاء</option>
                    <option value="الملابس الموسمية - الصيف">الصيف</option>
                    <option value="الملابس الموسمية - المناسبات">المناسبات</option>
                  </optgroup>
                  
                  <optgroup label="المجوهرات والإكسسوارات">
                    <option value="المجوهرات والإكسسوارات - الذهب">الذهب</option>
                    <option value="المجوهرات والإكسسوارات - الساعات">الساعات</option>
                    <option value="المجوهرات والإكسسوارات - إكسسوارات الشعر">إكسسوارات الشعر</option>
                  </optgroup>
                  
                  <optgroup label="الأغراض الشخصية">
                    <option value="الأغراض الشخصية - العدسات">العدسات</option>
                    <option value="الأغراض الشخصية - النظارات">النظارات</option>
                    <option value="الأغراض الشخصية - أدوات الحلاقة">أدوات الحلاقة</option>
                  </optgroup>
                  
                  <optgroup label="الهوايات والأدوات">
                    <option value="الهوايات والأدوات - الرسم">الرسم</option>
                    <option value="الهوايات والأدوات - الخياطة">الخياطة</option>
                    <option value="الهوايات والأدوات - التصوير">التصوير</option>
                  </optgroup>
                  
                  <optgroup label="الصيانة والأدوات">
                    <option value="الصيانة والأدوات - المفكات">المفكات</option>
                    <option value="الصيانة والأدوات - الشريط اللاصق">الشريط اللاصق</option>
                    <option value="الصيانة والأدوات - لمبات إضافية">لمبات إضافية</option>
                  </optgroup>
                  
                  <optgroup label="الطوارئ">
                    <option value="الطوارئ - حقيبة الإسعافات الأولية">حقيبة الإسعافات الأولية</option>
                    <option value="الطوارئ - الكشاف">الكشاف</option>
                    <option value="الطوارئ - بطاريات احتياطية">بطاريات احتياطية</option>
                  </optgroup>
                  
                  <optgroup label="الهدايا والمناسبات">
                    <option value="الهدايا والمناسبات - هدايا جاهزة">هدايا جاهزة</option>
                    <option value="الهدايا والمناسبات - بطاقات تهنئة">بطاقات تهنئة</option>
                    <option value="الهدايا والمناسبات - أغلفة الهدايا">أغلفة الهدايا</option>
                  </optgroup>
                  
                  <optgroup label="الوثائق الرسمية">
                    <option value="الوثائق الرسمية - الهوية">الهوية</option>
                    <option value="الوثائق الرسمية - جواز السفر">جواز السفر</option>
                    <option value="الوثائق الرسمية - الشهادات">الشهادات</option>
                    <option value="الوثائق الرسمية - الأوراق المهمة">الأوراق المهمة</option>
                  </optgroup>
                  
                  <optgroup label="السيارة">
                    <option value="السيارة - أوراق السيارة">أوراق السيارة</option>
                    <option value="السيارة - العطور">العطور</option>
                    <option value="السيارة - المناديل">المناديل</option>
                    <option value="السيارة - الشاحن">الشاحن</option>
                    <option value="السيارة - معدات الطوارئ">معدات الطوارئ</option>
                  </optgroup>
                  
                  <option value="إضافة تصنيف آخر">➕ إضافة تصنيف آخر</option>
                </select>
                <ChevronLeft className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            ) : (
              <div className="space-y-3">
                <div className="relative">
                  <Input 
                    value={customCategoryValue}
                    onChange={(e) => setCustomCategoryValue(e.target.value)}
                    placeholder="اكتب اسم التصنيف الجديد"
                    className="w-full text-right border-gray-300 bg-gray-50 pl-20"
                    dir="rtl"
                  />
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 flex gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (customCategoryValue.trim()) {
                          setCustomCategories([...customCategories, customCategoryValue.trim()]);
                          setSelectedLocation(customCategoryValue.trim());
                          setCustomCategoryValue('');
                          setShowCustomCategoryInput(false);
                        }
                      }}
                      className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCustomCategoryInput(false);
                        setCustomCategoryValue('');
                      }}
                      className="w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 text-right">اكتب اسم التصنيف واضغط ✓ للحفظ أو ✗ للإلغاء</p>
              </div>
            )}
          </div>

          {/* Date Field */}
          <div>
            <Label className="block mb-2 text-right">التاريخ</Label>
            <div className="relative">
              <Input 
                placeholder="يوم/شهر/سنة"
                value={selectedDate ? selectedDate.toLocaleDateString('ar-SA', { 
                  day: '2-digit', 
                  month: '2-digit', 
                  year: 'numeric' 
                }).replace(/\//g, '/') : ''}
                readOnly
                className="w-full text-right border-gray-300 bg-white pl-10 cursor-pointer"
                onClick={() => setIsCalendarOpen(true)}
              />
              <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
                <PopoverTrigger asChild>
                  <button 
                    type="button"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <Calendar className="w-5 h-5" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarComponent
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => {
                      setSelectedDate(date);
                      setIsCalendarOpen(false);
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          {/* Reminder Field */}
          <div>
            <Label className="block mb-2 text-right">موعد التنبيه</Label>
            <div className="relative">
              <select 
                value={reminderValue}
                onChange={(e) => setReminderValue(e.target.value)}
                className="w-full p-3 text-right border border-gray-300 bg-white rounded-lg appearance-none pl-10 pr-4"
              >
                <option value="بدون تنبيه">بدون تنبيه</option>
                <option value="خلال ساعة">خلال ساعة</option>
                <option value="خلال يوم">خلال يوم</option>
                <option value="خلال أسبوع">خلال أسبوع</option>
                <option value="خلال شهر">خلال شهر</option>
              </select>
              <Bell className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8">
          <Button className="w-full bg-gradient-to-l from-sky-300 to-emerald-300 text-white font-bold py-3 rounded-lg hover:opacity-90">
            حفظ
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto relative" dir="rtl">
      {/* Main content */}
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'suggestions' && <SuggestionsScreen />}
      {currentScreen === 'add' && <AddScreen />}
      {currentScreen === 'categories' && (
        <CategoriesScreen 
          onBack={() => setCurrentScreen('home')} 
          customCategories={customCategories}
          onAddCustomCategory={handleAddCustomCategory}
        />
      )}
      {currentScreen === 'profile' && <HomeScreen />}

      {/* Fixed Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg max-w-md mx-auto">
        <div className="flex items-center justify-between px-4 py-2" dir="rtl">
          {/* الرئيسية (Home) */}
          <button 
            onClick={() => setCurrentScreen('home')}
            className="flex flex-col items-center py-2 px-3 relative"
          >
            <Home className={`w-6 h-6 mb-1 ${currentScreen === 'home' ? 'text-blue-500' : 'text-gray-500'}`} />
            <span className={`text-xs ${currentScreen === 'home' ? 'text-blue-500 font-medium' : 'text-gray-500'}`}>الرئيسية</span>
            {currentScreen === 'home' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-purple-500 rounded-full"></div>
            )}
          </button>

          {/* الاقتراحات (Suggestions) */}
          <button 
            onClick={() => setCurrentScreen('suggestions')}
            className="flex flex-col items-center py-2 px-3 relative"
          >
            <Lightbulb className={`w-6 h-6 mb-1 ${currentScreen === 'suggestions' ? 'text-blue-500' : 'text-gray-500'}`} />
            <span className={`text-xs ${currentScreen === 'suggestions' ? 'text-blue-500 font-medium' : 'text-gray-500'}`}>الاقتراحات</span>
            {currentScreen === 'suggestions' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-purple-500 rounded-full"></div>
            )}
          </button>

          {/* إضافة (Add) - Center circular button */}
          <button 
            onClick={() => setCurrentScreen('add')}
            className="flex flex-col items-center py-1 px-3"
          >
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-1 shadow-lg">
              <Plus className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs text-gray-500">إضافة</span>
          </button>

          {/* التصنيفات (Categories) */}
          <button 
            onClick={() => setCurrentScreen('categories')}
            className="flex flex-col items-center py-2 px-3 relative"
          >
            <FileText className={`w-6 h-6 mb-1 ${currentScreen === 'categories' ? 'text-blue-500' : 'text-gray-500'}`} />
            <span className={`text-xs ${currentScreen === 'categories' ? 'text-blue-500 font-medium' : 'text-gray-500'}`}>التصنيفات</span>
            {currentScreen === 'categories' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-purple-500 rounded-full"></div>
            )}
          </button>

          {/* الملف الشخصي (Profile) */}
          <button 
            onClick={() => setCurrentScreen('profile')}
            className="flex flex-col items-center py-2 px-3 relative"
          >
            <User className={`w-6 h-6 mb-1 ${currentScreen === 'profile' ? 'text-blue-500' : 'text-gray-500'}`} />
            <span className={`text-xs ${currentScreen === 'profile' ? 'text-blue-500 font-medium' : 'text-gray-500'}`}>الملف الشخصي</span>
            {currentScreen === 'profile' && (
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-purple-500 rounded-full"></div>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}