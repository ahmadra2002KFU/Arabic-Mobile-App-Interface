import React, { useState } from 'react';
import { Home, Lightbulb, Plus, FileText, User } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto relative" dir="rtl">
      {/* Simple Header */}
      <div className="bg-gradient-to-l from-blue-500 to-green-400 p-4 text-white">
        <div className="text-center">
          <h1 className="text-lg font-medium">وفينا</h1>
          <p className="text-xs opacity-90">خدمات تقنية</p>
        </div>
      </div>

      {/* Simple Content */}
      <div className="p-4">
        <div className="bg-white p-4 rounded-lg shadow-sm mb-4">
          <h3 className="font-medium">مرحباً بك</h3>
          <p className="text-gray-600 text-sm">التطبيق يعمل بنجاح</p>
        </div>
      </div>

      {/* Simple Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg max-w-md mx-auto">
        <div className="flex items-center justify-between px-4 py-2" dir="rtl">
          <button className="flex flex-col items-center py-2 px-3">
            <Home className="w-6 h-6 mb-1 text-blue-500" />
            <span className="text-xs text-blue-500">الرئيسية</span>
          </button>
          
          <button className="flex flex-col items-center py-2 px-3">
            <Lightbulb className="w-6 h-6 mb-1 text-gray-500" />
            <span className="text-xs text-gray-500">الاقتراحات</span>
          </button>

          <button className="flex flex-col items-center py-1 px-3">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-1 shadow-lg">
              <Plus className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs text-gray-500">إضافة</span>
          </button>

          <button className="flex flex-col items-center py-2 px-3">
            <FileText className="w-6 h-6 mb-1 text-gray-500" />
            <span className="text-xs text-gray-500">التصنيفات</span>
          </button>

          <button className="flex flex-col items-center py-2 px-3">
            <User className="w-6 h-6 mb-1 text-gray-500" />
            <span className="text-xs text-gray-500">الملف الشخصي</span>
          </button>
        </div>
      </div>
    </div>
  );
}