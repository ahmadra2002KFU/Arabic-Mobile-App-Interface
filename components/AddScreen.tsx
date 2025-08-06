import { ChevronLeft, Calendar, Bell, Upload } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useState } from 'react';

interface AddScreenProps {
  onBack: () => void;
}

export function AddScreen({ onBack }: AddScreenProps) {
  const [reminderValue, setReminderValue] = useState('بدون تنبيه');

  return (
    <div className="pb-20">
      {/* Top Header Bar with Gradient */}
      <div className="bg-gradient-to-l from-[#7DD3FC] to-[#6EE7B7] p-4 text-white">
        <div className="flex items-center justify-between">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-[#D1FAE5] rounded-full flex items-center justify-center"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-lg font-bold text-center">إضافة غرض جديد</h1>
          <div className="w-10"></div>
        </div>
      </div>

      <div className="p-4 bg-[#F3F4F6] min-h-screen">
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
              className="w-full text-right border-[#E5E7EB] bg-white"
            />
          </div>

          {/* Item Location Field */}
          <div>
            <Label className="block mb-2 text-right">مكان الغرض</Label>
            <Input 
              placeholder="مثال: غرفة النوم - التسريحة"
              className="w-full text-right border-[#E5E7EB] bg-white"
            />
          </div>

          {/* Date Field */}
          <div>
            <Label className="block mb-2 text-right">التاريخ</Label>
            <div className="relative">
              <Input 
                placeholder="يوم/شهر/سنة"
                className="w-full text-right border-[#E5E7EB] bg-white pl-10"
              />
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Reminder Field */}
          <div>
            <Label className="block mb-2 text-right">موعد التنبيه</Label>
            <div className="relative">
              <select 
                value={reminderValue}
                onChange={(e) => setReminderValue(e.target.value)}
                className="w-full p-3 text-right border border-[#E5E7EB] bg-white rounded-lg appearance-none pl-10 pr-4"
              >
                <option value="بدون تنبيه">بدون تنبيه</option>
                <option value="خلال ساعة">خلال ساعة</option>
                <option value="خلال يوم">خلال يوم</option>
                <option value="خلال أسبوع">خلال أسبوع</option>
                <option value="خلال شهر">خلال شهر</option>
              </select>
              <Bell className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <ChevronLeft className="absolute left-8 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="mt-8">
          <Button className="w-full bg-gradient-to-l from-[#7DD3FC] to-[#6EE7B7] text-white font-bold py-3 rounded-lg hover:opacity-90">
            حفظ
          </Button>
        </div>
      </div>
    </div>
  );
}