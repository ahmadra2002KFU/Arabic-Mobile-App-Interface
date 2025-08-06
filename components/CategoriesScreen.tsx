import { Search, ChevronLeft, Plus } from 'lucide-react';
import { Input } from './ui/input';
import { useState } from 'react';

interface CategoriesScreenProps {
  onBack: () => void;
  customCategories: string[];
  onAddCustomCategory: (category: string) => void;
}

export function CategoriesScreen({ onBack, customCategories, onAddCustomCategory }: CategoriesScreenProps) {
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customValue, setCustomValue] = useState('');

  const categories = [
    {
      name: 'غرفة النوم',
      icon: '🛏',
      color: '#F4A300',
      subcategories: [
        { name: 'التسريحة', count: 8 },
        { name: 'خزانة العناية', count: 5 },
        { name: 'خزانة الأدوية', count: 3 },
        { name: 'دولاب ملابس', count: 12 }
      ]
    },
    {
      name: 'المطبخ',
      icon: '🍽️',
      color: '#3BA4F1',
      subcategories: [
        { name: 'الثلاجة', count: 15 },
        { name: 'الأرفف العلوية', count: 7 },
        { name: 'الأرفف السفلية', count: 9 }
      ]
    },
    {
      name: 'أدوات التنظيف',
      icon: '🧹',
      color: '#42B883',
      subcategories: [
        { name: 'أدوات التنظيف', count: 6 }
      ]
    },
    {
      name: 'التخزين',
      icon: '📦',
      color: '#F6C343',
      subcategories: [
        { name: 'التخزين', count: 4 }
      ]
    },
    {
      name: 'دورة المياه',
      icon: '🚿',
      color: '#6EC1E4',
      subcategories: [
        { name: 'دورة المياه', count: 11 }
      ]
    },
    {
      name: 'المكتب',
      icon: '📚',
      color: '#9B59B6',
      subcategories: [
        { name: 'الكتب', count: 25 },
        { name: 'الشهادات', count: 3 }
      ]
    },
    {
      name: 'الفواتير',
      icon: '🧾',
      color: '#F778A1',
      subcategories: [
        { name: 'شراء', count: 18 },
        { name: 'شهرية', count: 8 },
        { name: 'سنوية', count: 4 }
      ]
    },
    {
      name: 'قائمة الشراء',
      icon: '🛒',
      color: '#B492EC',
      subcategories: [
        { name: 'الأغراض المخلّصة', count: 7 },
        { name: 'الأغراض منتهية الصلاحية', count: 2 }
      ]
    }
  ];

  const handleAddCustomCategory = () => {
    if (customValue.trim()) {
      onAddCustomCategory(customValue.trim());
      setCustomValue('');
      setShowCustomInput(false);
    }
  };

  return (
    <div className="pb-20 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="fixed top-0 left-0 right-0 max-w-md mx-auto z-10">
        <div className="bg-gradient-to-l from-[#54C5F7] to-[#6EDC95] h-20 p-4 text-white flex items-center">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-[#A8E8B5] rounded-full flex items-center justify-center mr-4"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-lg font-bold text-center flex-1 mr-14">التصنيفات</h1>
        </div>
      </div>

      {/* Content with top spacing for fixed header */}
      <div className="pt-20">
        {/* Search Bar */}
        <div className="bg-white p-4">
          <div className="relative">
            <Input 
              placeholder="ابحث في التصنيفات..."
              className="pr-10 bg-white border-0 rounded-2xl text-right shadow-sm"
            />
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#A5A5A5]" />
          </div>
        </div>

        {/* Main Categories Section */}
        <div className="px-4 pb-4">
          {/* Custom Categories */}
          {customCategories.length > 0 && (
            <div className="mb-6">
              <h3 className="text-black font-bold text-right mb-3">التصنيفات المخصصة</h3>
              {customCategories.map((category, index) => (
                <div key={index} className="bg-white rounded-lg p-4 mb-2 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                        <span className="text-lg">📁</span>
                      </div>
                      <span className="text-black font-bold">{category}</span>
                    </div>
                    <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-sm">0</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Default Categories */}
          {categories.map((category, index) => (
            <div key={index} className="mb-6">
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-3">
                <div 
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <span className="text-lg" style={{ color: category.color }}>
                    {category.icon}
                  </span>
                </div>
                <h3 className="text-black font-bold text-right">{category.name}</h3>
              </div>

              {/* Subcategories */}
              <div className="space-y-2">
                {category.subcategories.map((sub, subIndex) => (
                  <div key={subIndex} className="bg-white rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-black text-right">{sub.name}</span>
                      <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-sm">
                        {sub.count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Add New Category Button */}
          {!showCustomInput ? (
            <button
              onClick={() => setShowCustomInput(true)}
              className="w-full bg-white rounded-full p-4 shadow-sm flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5 text-gray-400" />
              <span className="text-gray-400">إضافة تصنيف آخر</span>
            </button>
          ) : (
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex gap-2">
                <Input
                  value={customValue}
                  onChange={(e) => setCustomValue(e.target.value)}
                  placeholder="اكتب اسم التصنيف الجديد"
                  className="flex-1 text-right"
                  dir="rtl"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddCustomCategory()}
                />
                <button
                  onClick={handleAddCustomCategory}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
                >
                  حفظ
                </button>
                <button
                  onClick={() => {
                    setShowCustomInput(false);
                    setCustomValue('');
                  }}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  إلغاء
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}