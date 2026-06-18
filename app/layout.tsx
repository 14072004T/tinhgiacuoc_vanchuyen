import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chuyển Nhà Miền Nam - Dịch vụ vận chuyển uy tín",
  description: "Dịch vụ chuyển nhà trọn gói, chuyển văn phòng giá rẻ, uy tín.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body className="bg-slate-50 text-gray-800 antialiased flex flex-col min-h-screen">
        {/* HEADER */}
        <header className="bg-white shadow-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex flex-wrap justify-between items-center">
            <a href="/" className="text-xl font-bold text-red-700 uppercase tracking-wide">
              Chuyển Nhà Miền Nam
            </a>
            <nav className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
              <a href="/" className="hover:text-red-700 transition">Trang Chủ</a>
              <a href="#" className="hover:text-red-700 transition">Chuyển Nhà</a>
              <a href="#" className="hover:text-red-700 transition">Chuyển Văn Phòng</a>
              <a href="#" className="hover:text-red-700 transition">Dịch Vụ</a>
              <a href="#" className="hover:text-red-700 transition">Giới Thiệu</a>
              <a href="#" className="hover:text-red-700 transition">Liên Hệ</a>
            </nav>
            <a href="tel:0937666323" className="bg-red-700 text-white px-4 py-2 rounded-md font-bold text-sm hover:bg-red-800 transition">
              📞 0937.666.323
            </a>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-grow">{children}</main>

        {/* FOOTER */}
        <footer className="bg-slate-900 text-gray-400 pt-12 pb-6 border-t border-gray-800">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 text-sm">
            <div>
              <h3 className="text-white font-bold text-base mb-4">Chuyển Nhà Miền Nam</h3>
              <p className="leading-relaxed">Đơn vị cùng cấp dịch vụ chuyển nhà, văn phòng trọn gói uy tín hàng đầu tại TP.HCM và các tỉnh lân cận.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Dịch vụ</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white">Chuyển nhà trọn gói</a></li>
                <li><a href="#" className="hover:text-white">Chuyển văn phòng</a></li>
                <li><a href="#" className="hover:text-white">Thuê xe tải</a></li>
                <li><a href="#" className="hover:text-white">Chuyển kho xưởng</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Chính sách</h4>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-white">Chính sách bảo mật</a></li>
                <li><a href="#" className="hover:text-white">Điều khoản dịch vụ</a></li>
                <li><a href="#" className="hover:text-white">Bảng giá tham khảo</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Liên hệ</h4>
              <p className="mb-2">📍 274 Thạch Lam, Phú Thạnh, Tân Phú, TP.HCM</p>
              <p className="mb-2">📞 Hotline: 0937.666.323</p>
              <p>✉️ contact@chuyennhamiennam.com</p>
            </div>
          </div>
          <div className="container mx-auto px-4 mt-8 pt-6 border-t border-gray-800 text-center text-xs">
            © 2026 Chuyển Nhà Miền Nam. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}