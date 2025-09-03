'use client';

import { useState } from 'react';

export default function AdmissionForm() {
  const [message, setMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [showForm, setShowForm] = useState<boolean>(true);

  // This function simulates the server action.
  // In a real Next.js app, this would be a separate file.
  const createStudent = async (formData: FormData) => {
    // Simulate a successful API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: 'ข้อมูลนักเรียนถูกบันทึกเรียบร้อยแล้ว!',
        });
      }, 1000);
    });
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);

    const result: any = await createStudent(formData);

    setMessage(result.message);
    setSuccess(result.success);
    setIsLoading(false);

    if (result.success) {
      setTimeout(() => {
        // In this single-file environment, we simulate navigation by hiding the form.
        setShowForm(false);
      }, 1500);
    }
  }

  const formFields = [
    {
      label: 'ชื่อ',
      name: 'firstName',
      placeholder: 'ชื่อจริง',
      type: 'text',
    },
    {
      label: 'นามสกุล',
      name: 'lastName',
      placeholder: 'นามสกุล',
      type: 'text',
    },
    {
      label: 'สาขา',
      name: 'major',
      placeholder: 'เช่น วิทยาการคอมพิวเตอร์',
      type: 'text',
    },
    {
      label: 'คณะ',
      name: 'faculty',
      placeholder: 'เช่น คณะวิทยาศาสตร์',
      type: 'text',
    },
    {
      label: 'อีเมล',
      name: 'email',
      placeholder: 'example@email.com',
      type: 'email',
    },
    {
      label: 'เบอร์โทรศัพท์',
      name: 'phone',
      placeholder: '08xxxxxxxx',
      type: 'tel',
    },
  ];

  if (!showForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center p-6 sm:p-10">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-2xl border-t-8 border-indigo-600 flex flex-col items-center justify-center text-center">
          <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle-2 text-green-500 mb-4 animate-scale-in">
            <circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>
          </svg>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">สำเร็จ!</h2>
          <p className="text-gray-600 mb-6">ข้อมูลนักเรียนถูกบันทึกเรียบร้อยแล้ว</p>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-full shadow-lg transition-transform hover:scale-105"
          >
            เพิ่มนักเรียนใหม่
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center p-6 sm:p-10">
      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl w-full max-w-2xl border-t-8 border-indigo-600 animate-fade-in-up">
        <header className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
          <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-700 tracking-tight drop-shadow-sm">
            แบบฟอร์มเพิ่มนักเรียน
          </h1>
          <button
            onClick={() => setShowForm(false)} // Simulate navigation back
            className="text-gray-400 hover:text-gray-600 transition-colors text-3xl font-bold"
            aria-label="Close form"
          >
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </header>
        <p className="text-gray-600 mb-8 text-md md:text-lg">
          กรุณากรอกข้อมูลนักเรียนให้ครบถ้วนเพื่อเพิ่มเข้าสู่ระบบ
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {formFields.map(({ label, name, placeholder, type }) => (
              <div key={name} className="relative">
                <label
                  htmlFor={name}
                  className="block text-gray-700 font-semibold mb-2"
                >
                  {label}:
                </label>
                <div>
                  <input
                    type={type}
                    name={name}
                    id={name}
                    required
                    placeholder={placeholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent placeholder-gray-400 transition duration-300 ease-in-out"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-between pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full md:w-auto px-8 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-full shadow-lg transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-offset-2 focus:ring-indigo-500
                ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:from-indigo-700 hover:to-purple-700'}
              `}
            >
              {isLoading ? 'กำลังส่งข้อมูล...' : 'ส่งข้อมูล'}
            </button>
            {message && (
              <div
                className={`mt-6 p-4 rounded-lg text-center font-medium w-full shadow-md flex items-center justify-center gap-2
                  ${
                    success
                      ? 'bg-green-100 text-green-700 border border-green-300'
                      : 'bg-red-100 text-red-700 border border-red-300'
                  }
                `}
              >
                {success ? (
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x-circle"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
                )}
                {message}
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
