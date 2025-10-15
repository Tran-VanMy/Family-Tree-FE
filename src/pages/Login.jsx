import React from 'react'
import { Link } from 'react-router-dom'

export default function LoginView({
  email,
  password,
  loading,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}) {

  return (
    <div className="flex items-center justify-center h-screen p-4 bg-[#f6f7fb] text-[#111827] font-[Inter,ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial]">
      <div className="w-[420px] bg-white rounded-xl shadow-[0_8px_24px_rgba(16,24,40,0.06)] p-6">
        <h2 className="m-0 mb-3 text-xl font-semibold">Đăng nhập</h2>
        <p className="text-sm text-gray-500 mb-3">
          Nếu chưa có tài khoản thì ấn{' '}
          <Link to="/register" className="text-blue-600 underline cursor-pointer">
            Đăng ký
          </Link>
        </p>

        <form onSubmit={onSubmit}>
          <input
            className="w-full px-3 py-2 rounded-lg border border-gray-200 mb-3 outline-none"
            placeholder="Email"
            value={email}
            onChange={onEmailChange}
          />
          <input
            className="w-full px-3 py-2 rounded-lg border border-gray-200 mb-3 outline-none"
            type="password"
            placeholder="Mật khẩu"
            value={password}
            onChange={onPasswordChange}
          />
          <button
            className="w-full px-3 py-2 rounded-lg border-none bg-blue-600 text-white cursor-pointer font-semibold disabled:opacity-70"
            type="submit"
            disabled={loading}
          >
            <Link to="/app" className="cursor-pointer">
              Đăng nhập
            </Link>
          </button>
        </form>

        <div className="mt-3">
          <small className="text-gray-500 text-sm">
            Chào Mừng Bạn Đến Với Chúng Tôi - Hãy đăng nhập để sử dụng!
          </small>
        </div>
      </div>
    </div>
  )
}
