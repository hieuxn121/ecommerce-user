'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { LoginPayload, AuthResponse } from '@/types/auth';
import { useAuth } from '@/context/auth-context';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [form, setForm] = useState<LoginPayload>({ email: '', password: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.post<AuthResponse>('/auth/signin', form);
      login(res.data.access_token);
      router.push('/');
    } catch (err) {
      alert('Đăng nhập thất bại!');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Đăng nhập</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full border p-2" />
        <input name="password" type="password" placeholder="Mật khẩu" value={form.password} onChange={handleChange} className="w-full border p-2" />
        <button type="submit" className="bg-green-500 text-white px-4 py-2">Đăng nhập</button>
      </form>
    </div>
  );
}
