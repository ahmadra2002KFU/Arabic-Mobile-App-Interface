import React from 'react';
import { Button } from './components/ui/button';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center" dir="rtl">
      <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          وفينا
        </h1>
        <p className="text-center text-gray-600 mb-4">
          Testing UI Components
        </p>
        <Button className="w-full">
          اختبار الزر
        </Button>
      </div>
    </div>
  );
}