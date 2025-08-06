import { Search, ChevronLeft } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SuggestionsScreenProps {
  onBack: () => void;
}

export function SuggestionsScreen({ onBack }: SuggestionsScreenProps) {
  return (
    <div className="pb-20">
      {/* Top Bar Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <button onClick={onBack}>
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
            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">غسول الوجه</span>
                <span className="text-gray-600 text-sm">غرفة النوم: درج التسريحة</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">تونر</span>
                <span className="text-gray-600 text-sm">الحمام: رف العناية</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">سيروم فيتامين سي</span>
                <span className="text-gray-600 text-sm">غرفة النوم: درج التسريحة</span>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">كريم مرطب</span>
                <span className="text-gray-600 text-sm">الحمام: رف العناية</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}