'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { RegisterPayload } from '@/types/auth';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState<RegisterPayload>({
    email: '',
    password: '',
    name: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/auth/signup', form);
      router.push('/signin');
    } catch (err) {
      alert('Đăng ký thất bại!');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Đăng ký</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Tên" value={form.name} onChange={handleChange} className="w-full border p-2" />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full border p-2" />
        <input name="password" placeholder="Mật khẩu" type="password" value={form.password} onChange={handleChange} className="w-full border p-2" />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2">Đăng ký</button>
      </form>
    </div>
  );
}
