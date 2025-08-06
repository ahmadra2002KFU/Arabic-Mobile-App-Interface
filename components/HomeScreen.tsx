import { Search, ArrowLeft, ArrowRight, Plus, FileText, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function HomeScreen() {
  return (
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
}