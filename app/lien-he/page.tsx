'use client';
import { Mail, MapPin, Phone, CheckCircle2, Award, TrendingUp, Users, Target, Search, BarChart, GraduationCap, Globe, PenTool, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';

export default function LienHe() {
  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-red-900 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">FOOGLE<span className="text-red-500">SEO</span></h1>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium">
            SEO & Digital Marketing agency định hướng hiệu suất – Đồng hành cùng doanh nghiệp tăng trưởng vượt trội trong môi trường số.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl -mt-10 relative z-20 space-y-12">
        
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center space-y-4 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto">
              <Phone className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg">Tư vấn miễn phí</h3>
              <a href="tel:0913494839" className="text-red-600 font-extrabold text-xl mt-1 block">091 349 48 39</a>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center space-y-4 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
              <Mail className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg">Email</h3>
              <a href="mailto:info@foogleseo.com" className="text-slate-600 font-semibold text-lg mt-1 block hover:text-blue-600">info@foogleseo.com</a>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center space-y-4 hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
              <MapPin className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg">Trụ sở chính (TP.HCM)</h3>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Số 46, Đường số 10, Phường 10, Quận Gò Vấp, TP. Hồ Chí Minh
              </p>
            </div>
          </div>
        </div>

        {/* History & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-900 flex items-center space-x-3">
              <Target className="w-8 h-8 text-red-600" />
              <span>Lịch sử, Sứ mệnh & Tầm nhìn</span>
            </h2>
            <p className="text-slate-600 leading-relaxed">
              <strong>FOOGLESEO</strong> (Công ty TNHH Công nghệ & Truyền thông Foogle) tập trung cung cấp các giải pháp SEO, đào tạo Digital Marketing và dịch vụ truyền thông số toàn diện.
            </p>
            <div className="space-y-4 pt-2">
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm border-l-4 border-l-red-500">
                <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-2">Sứ mệnh</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Mang đến giải pháp SEO & Digital Marketing hiệu quả, minh bạch, cập nhật xu hướng mới nhất, giúp khách hàng tối ưu hóa chuyển đổi, tăng trưởng doanh số và xây dựng thương hiệu bền vững.</p>
              </div>
              <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm border-l-4 border-l-blue-500">
                <h4 className="font-bold text-slate-800 text-sm uppercase tracking-wider mb-2">Tầm nhìn</h4>
                <p className="text-slate-600 text-sm leading-relaxed">Trở thành đơn vị tiên phong về đào tạo và triển khai Digital Marketing thực chiến, dẫn đầu về chất lượng dịch vụ SEO tại Việt Nam.</p>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: TrendingUp, title: "Hiệu suất thực tế", desc: "Hàng trăm dự án thành công, giúp khách hàng tăng trưởng doanh thu." },
              { icon: GraduationCap, title: "Chuyên môn sâu", desc: "Luôn cập nhật thuật toán, xu hướng mới nhất." },
              { icon: Award, title: "Uy tín & Minh bạch", desc: "Được nhiều doanh nghiệp tin chọn, vinh danh uy tín." },
              { icon: Users, title: "Đồng hành & Hỗ trợ", desc: "Quy trình rõ ràng, báo cáo định kỳ, hỗ trợ xuyên suốt." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
                <div className="w-10 h-10 bg-slate-50 text-slate-700 rounded-xl flex items-center justify-center">
                  <item.icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div className="space-y-8 pt-6">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-extrabold text-slate-900">Dịch vụ & Giải pháp chính</h2>
            <p className="text-slate-500">Chúng tôi cung cấp hệ sinh thái Digital Marketing toàn diện</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Search, label: "SEO tổng thể" },
              { icon: MapPin, label: "SEO Google Maps" },
              { icon: GraduationCap, label: "Đào tạo SEO" },
              { icon: Globe, label: "Thiết kế website" },
              { icon: PenTool, label: "Content Marketing" },
              { icon: LinkIcon, label: "Link building" },
              { icon: BarChart, label: "Quảng cáo Google" },
              { icon: Users, label: "Quảng cáo Facebook" },
            ].map((srv, idx) => (
              <div key={idx} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center space-x-3 hover:border-red-200 hover:bg-red-50/30 transition-all cursor-pointer group">
                <srv.icon className="w-5 h-5 text-red-500 group-hover:scale-110 transition-transform" />
                <span className="font-bold text-slate-700 text-sm">{srv.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm space-y-8 mt-10">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-slate-900">Đội ngũ lãnh đạo & Chuyên gia</h2>
            <p className="text-slate-500 leading-relaxed text-sm">
              FOOGLESEO quy tụ đội ngũ chuyên gia SEO & Digital Marketing giàu kinh nghiệm, đam mê và luôn cập nhật kiến thức mới nhất, từng làm việc tại các agency lớn và sở hữu nhiều chứng chỉ quốc tế.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { name: "Trình Nguyễn", role: "CEO, Founder" },
              { name: "Hiếu Giang", role: "SEO Manager" },
              { name: "Thái Thùy", role: "HR Manager" },
              { name: "Quang Thiện", role: "Content Manager" },
              { name: "Nam Nguyễn", role: "ADS Specialist" },
              { name: "Như Thảo", role: "Project Manager" }
            ].map((member, idx) => (
              <div key={idx} className="text-center space-y-3">
                <div className="w-20 h-20 bg-slate-100 rounded-full mx-auto border-4 border-white shadow-md flex items-center justify-center overflow-hidden">
                  <User className="w-8 h-8 text-slate-300" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{member.name}</h4>
                  <p className="text-[10px] uppercase font-bold text-red-500 mt-1">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Commitments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gradient-to-r from-red-600 to-red-800 rounded-3xl p-8 md:p-12 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
            <Award className="w-64 h-64" />
          </div>
          <div className="space-y-4 relative z-10">
            <h2 className="text-3xl font-extrabold">Cam kết & Giá trị</h2>
            <p className="text-red-100 text-sm leading-relaxed">FOOGLESEO – Nâng tầm thương hiệu, tối ưu hiệu suất. Đồng hành phát triển bền vững cùng doanh nghiệp Việt trong kỷ nguyên số.</p>
          </div>
          <div className="space-y-4 relative z-10">
            {[
              "Đặt lợi ích khách hàng lên hàng đầu, tập trung vào kết quả thực tế và tăng trưởng bền vững.",
              "Luôn minh bạch trong quy trình, báo cáo, hỗ trợ khách hàng xuyên suốt dự án.",
              "Đổi mới, sáng tạo, cập nhật công nghệ và xu hướng mới nhất để mang lại giải pháp tối ưu.",
              "Xây dựng mối quan hệ đối tác tin cậy, lâu dài với mọi khách hàng."
            ].map((txt, i) => (
              <div key={i} className="flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
                <p className="text-sm text-red-50">{txt}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

// Minimal user icon for team placeholders
function User({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
