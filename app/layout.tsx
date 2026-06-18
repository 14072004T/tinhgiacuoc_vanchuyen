import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import { Truck, Phone, MapPin, Mail, Compass, ShieldCheck, Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Chuyển Nhà Miền Nam - Dịch vụ vận chuyển uy tín",
  description: "Dịch vụ chuyển nhà trọn gói, chuyển văn phòng giá rẻ, uy tín.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        {/* Leaflet CSS */}
        <link 
          rel="stylesheet" 
          href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" 
          integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" 
          crossOrigin="" 
        />
      </head>
      <body className="bg-slate-50 text-slate-900 antialiased flex flex-col min-h-screen">
        {/* Leaflet JS Script - Loaded before hydration to prevent map rendering delays */}
        <Script 
          src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" 
          integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" 
          crossOrigin="" 
          strategy="beforeInteractive" 
        />

        {/* HEADER */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/60 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex flex-wrap justify-between items-center">
            <a href="/" className="flex items-center space-x-2 text-xl font-extrabold text-red-700 tracking-tight transition-transform duration-200 active:scale-95">
              <Truck className="w-6 h-6 text-red-600" />
              <span>CHUYỂN NHÀ MIỀN NAM</span>
            </a>
            <nav className="hidden md:flex space-x-8 text-sm font-semibold text-slate-600">
              <a href="/" className="relative py-1 hover:text-red-700 transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-red-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">Trang Chủ</a>
              <a href="/tinh-gia" className="relative py-1 hover:text-red-700 transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-red-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">Bảng Giá</a>
              <a href="/dat-lich" className="relative py-1 hover:text-red-700 transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-red-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">Đặt Lịch</a>
              <a href="/theo-doi" className="relative py-1 hover:text-red-700 transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-red-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">Theo Dõi</a>
              <a href="/lien-he" className="relative py-1 hover:text-red-700 transition-colors after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-red-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform">Liên Hệ</a>
            </nav>
            <a 
              href="tel:0937666323" 
              className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-red-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-md shadow-red-700/10 hover:shadow-lg hover:shadow-red-700/20 hover:from-red-700 hover:to-red-900 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Phone className="w-4 h-4" />
              <span>0937.666.323</span>
            </a>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-grow">{children}</main>

        {/* FOOTER */}
        <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-white font-extrabold text-lg">
                <span className="text-xl">FOOGLE<span className="text-red-500">SEO</span></span>
              </div>
              <p className="leading-relaxed text-slate-400">
                SEO & Digital Marketing agency định hướng hiệu suất – Đồng hành cùng doanh nghiệp tăng trưởng vượt trội trong môi trường số.
              </p>
              <div className="flex items-center space-x-3 text-slate-200 bg-red-950/40 border border-red-900/30 px-3 py-2 rounded-lg w-fit">
                <ShieldCheck className="w-4 h-4 text-red-500" />
                <span className="text-xs font-semibold uppercase tracking-wider">Đã được bảo hiểm 100%</span>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">Dịch vụ</h4>
              <ul className="space-y-2.5">
                <li><a href="#" className="hover:text-white transition-colors">Dịch vụ SEO tổng thể</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Đào tạo SEO</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Thiết kế Website</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Quảng cáo Google & Facebook</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">Thông tin thêm</h4>
              <ul className="space-y-2.5">
                <li><a href="/lien-he" className="hover:text-white transition-colors">Liên hệ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Giới thiệu</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Tuyển dụng</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">Liên hệ</h4>
              <ul className="space-y-3">
                <li className="flex items-start space-x-2.5">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                  <span>Trụ sở chính: Số 46, Đường số 10, Phường 10, Quận Gò Vấp, TP.HCM</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span className="text-slate-500">VP Hà Nội: 53 Lãng Yên, P. Thanh Lương, Hai Bà Trưng</span>
                </li>
                <li className="flex items-start space-x-2.5">
                  <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  <span className="text-slate-500">VP Huế: 69/2 Phạm Thị Liên, P. Kim Long, TP. Huế</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-red-500 shrink-0" />
                  <a href="tel:0913494839" className="hover:text-white transition-colors font-semibold">091 349 48 39</a>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-red-500 shrink-0" />
                  <a href="mailto:info@foogleseo.com" className="hover:text-white transition-colors">info@foogleseo.com</a>
                </li>
              </ul>
            </div>
            
          </div>
          
          <div className="container mx-auto px-4 mt-12 pt-8 border-t border-slate-900 text-center text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center">
            <p>© 2026 Công Ty TNHH Công Nghệ & Truyền Thông FOOGLE - Mã số thuế: 0316314644</p>
            <p className="mt-2 md:mt-0 flex items-center space-x-2"><span>DMCA.com Protection Status</span></p>
          </div>
        </footer>
      </body>
    </html>
  );
}