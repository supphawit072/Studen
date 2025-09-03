'use client';

import Link from 'next/link';
import { Student } from '@prisma/client';
import { useRouter } from 'next/navigation';
import React, { useState, useTransition } from 'react';
import { deleteStudent } from './actions/studentActions';
import DeleteStudentButton from './components/DeleteStudentButton';

interface Props {
  students: Student[];
}

export default function StudentList({ students }: Props) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleDelete(id: number) {
    if (!confirm('คุณต้องการลบนักเรียนคนนี้หรือไม่?')) return;

    setLoadingId(id);
    setError(null);

    startTransition(async () => {
      const result = await deleteStudent(id.toString());

      if (result.success) {
        alert(result.message);
        router.refresh();
      } else {
        setError(result.message);
      }

      setLoadingId(null);
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-6xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl transition-all duration-300">
        <header className="flex flex-col sm:flex-row justify-between items-center mb-8 pb-4 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-indigo-700 dark:text-indigo-400 drop-shadow-lg mb-4 sm:mb-0">
            รายชื่อนักเรียน
          </h1>
          <Link
            href="/add_students"
            className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-300 transform hover:scale-105"
          >
            + เพิ่มนักเรียน
          </Link>
        </header>

        {error && <p className="text-center text-red-500 dark:text-red-400 font-semibold mb-4">{error}</p>}

        {students.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {students.map((student) => (
              <div
                key={student.id}
                className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-6 transition-all duration-300 hover:shadow-xl hover:scale-105 border border-gray-200 dark:border-gray-700 group"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4">
                  <div className="space-y-1 flex-grow">
                    <h2 className="font-bold text-xl text-indigo-700 dark:text-indigo-400">
                      {student.firstName} {student.lastName}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{student.major}</p>
                  </div>
                  <div className="mt-4 sm:mt-0 flex space-x-2">
                    <Link
                      href={`/edit_student/${student.id}`}
                      className="px-4 py-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 border border-blue-500 dark:border-blue-400 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900 transition-all duration-200"
                    >
                      แก้ไข
                    </Link>
                    <DeleteStudentButton studentId={student.id} />
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-indigo-600 dark:text-indigo-500 w-28 shrink-0">อีเมล:</p>
                    <p className="truncate">{student.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-indigo-600 dark:text-indigo-500 w-28 shrink-0">คณะ:</p>
                    <p>{student.faculty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-indigo-600 dark:text-indigo-500 w-28 shrink-0">เบอร์โทรศัพท์:</p>
                    <p>{student.phone}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 bg-gray-100 dark:bg-gray-700 rounded-xl">
            <svg
              className="w-20 h-20 text-gray-400 mb-4 animate-pulse"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M12 4.354a4 4 0 110 5.292M12 20a9 9 0 100-18 9 9 0 000 18z"
              ></path>
            </svg>
            <p className="text-center text-gray-500 dark:text-gray-400 text-xl font-medium">ยังไม่มีข้อมูลนักเรียนในระบบ 😔</p>
          </div>
        )}
      </div>
    </div>
  );
}