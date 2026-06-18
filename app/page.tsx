'use client';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    // Chuyển hướng sang trang kết quả tính giá
    router.push('/tinh-gia');
  };

  return (
    <>
      {/* 1. HERO SECTION & FORM TÍNH GIÁ */}
      <section 
        className="relative bg-cover bg-center py-20 min-h-[550px] flex items-center" 
        style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80')` }}
      >
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 text-white space-y-6">
            <span className="bg-red-700 text-white text-xs font-bold uppercase px-3 py-1 rounded">Chuyên nghiệp & Tận tâm</span>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Dịch vụ vận chuyển<br />uy tín hàng đầu</h1>
            <p className="text-gray-200 text-lg max-w-xl">Chúng tôi mang đến giải pháp chuyển dọn trọn gói tối ưu, giúp bạn an tâm bắt đầu hành trình mới tại nơi ở mới một cách nhẹ nhàng nhất.</p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => router.push('/dat-lich')} className="bg-red-700 text-white font-bold px-6 py-3 rounded shadow hover:bg-red-800 transition">Đặt Lịch Ngay</button>
              <a href="#quy-trinh" className="bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded hover:bg-white/30 transition">Xem Bảng Giá</a>
            </div>
          </div>

          {/* Form Tính Giá Nhanh */}
          <div className="lg:col-span-5 bg-white p-6 rounded-lg shadow-xl border border-gray-100">
            <div className="flex items-center space-x-2 mb-4 border-b pb-3">
              <span className="text-xl">📋</span>
              <h3 className="text-lg font-bold text-gray-800">Tính Giá Nhanh</h3>
            </div>
            <form onSubmit={handleCalculate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Điểm đi</label>
                <input type="text" placeholder="Nhập địa chỉ đi" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-red-600" required />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Điểm đến</label>
                <input type="text" placeholder="Nhập địa chỉ đến" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-red-600" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Loại xe</label>
                  <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:border-red-600">
                    <option>Xe tải 500kg</option>
                    <option>Xe tải 1000kg</option>
                    <option>Xe tải 2000kg</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Quãng đường (km)</label>
                  <input type="number" placeholder="Ước tính" className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-red-600" />
                </div>
              </div>
              <button type="submit" className="w-full bg-red-700 text-white font-bold py-3 rounded hover:bg-red-800 transition shadow uppercase text-sm tracking-wider">
                Nhận báo giá ước tính
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2. TẠI SAO CHỌN CHÚNG TÔI */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Tại sao chọn Chuyển Nhà Miền Nam?</h2>
            <div className="w-16 h-1 bg-red-700 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-50 rounded-lg border border-gray-100 space-y-3">
              <div className="w-12 h-12 bg-red-100 text-red-700 flex items-center justify-center rounded-lg text-xl font-bold">🛡️</div>
              <h3 className="font-bold text-lg">Uy Tín Tuyệt Đối</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Hơn 10 năm kinh nghiệm trong ngành vận tải, cam kết bảo hiểm 100% giá trị tài sản trong quá trình vận chuyển.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-lg border border-gray-100 space-y-3">
              <div className="w-12 h-12 bg-orange-100 text-orange-700 flex items-center justify-center rounded-lg text-xl font-bold">⚡</div>
              <h3 className="font-bold text-lg">Nhanh Chóng</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Đội ngũ phản ứng nhanh, có mặt sau 30 phút. Quy trình làm việc khoa học, tối ưu thời gian cho khách hàng.</p>
            </div>
            <div className="p-6 bg-slate-50 rounded-lg border border-gray-100 space-y-3">
              <div className="w-12 h-12 bg-blue-100 text-blue-700 flex items-center justify-center rounded-lg text-xl font-bold">💰</div>
              <h3 className="font-bold text-lg">Tiết Kiệm Chi Phí</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Giá cước cạnh tranh nhất thị trường. Cam kết không phát sinh chi phí ngoài hợp đồng đã ký kết.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DỊCH VỤ VẬN CHUYỂN CHUYÊN NGHIỆP */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Dịch vụ vận chuyển chuyên nghiệp</h2>
              <p className="text-gray-500 text-sm mt-1">Chúng tôi cung cấp đa dạng loại hình vận tải đáp ứng mọi nhu cầu của bạn.</p>
            </div>
            <a href="#" className="text-red-700 font-semibold text-sm hover:underline hidden sm:block">Xem tất cả dịch vụ →</a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Item 1 */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="h-48 bg-gray-200 relative">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=500&q=80" alt="Chuyển nhà" className="w-full h-full object-cover" />
                <span className="absolute top-3 left-3 bg-red-700 text-white text-xs px-2 py-0.5 rounded font-bold">Phổ biến</span>
              </div>
              <div className="p-5 space-y-3">
                <h3 className="font-bold text-lg">Chuyển Nhà Trọn Gói</h3>
                <p className="text-gray-600 text-sm line-clamp-2">Bao gồm phân loại, đóng gói, tháo lắp nội thất và vận chuyển an toàn đến nhà mới.</p>
                <div className="flex justify-between items-center pt-2 border-t text-sm">
                  <span className="text-red-700 font-bold">Từ 590.000đ</span>
                  <button onClick={() => router.push('/dat-lich')} className="text-gray-400 hover:text-red-700">➜</button>
                </div>
              </div>
            </div>
            {/* Item 2 */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="h-48 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=80" alt="Văn phòng" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 space-y-3">
                <h3 className="font-bold text-lg">Chuyển Văn Phòng</h3>
                <p className="text-gray-600 text-sm line-clamp-2">Giải pháp di dời văn phòng chuyên nghiệp, đảm bảo tiến độ và an toàn thiết bị điện tử.</p>
                <div className="flex justify-between items-center pt-2 border-t text-sm">
                  <span className="text-red-700 font-bold">Liên hệ báo giá</span>
                  <button onClick={() => router.push('/dat-lich')} className="text-gray-400 hover:text-red-700">➜</button>
                </div>
              </div>
            </div>
            {/* Item 3 */}
            <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
              <div className="h-48 bg-gray-200">
                <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=500&q=80" alt="Thuê xe tải" className="w-full h-full object-cover" />
              </div>
              <div className="p-5 space-y-3">
                <h3 className="font-bold text-lg">Cho Thuê Xe Tải</h3>
                <p className="text-gray-600 text-sm line-clamp-2">Hệ thống xe tải đa dạng tải trọng từ 500kg đến 10 tấn, đời mới, tài xế thông thạo đường.</p>
                <div className="flex justify-between items-center pt-2 border-t text-sm">
                  <span className="text-red-700 font-bold">Chỉ từ 290.000đ</span>
                  <button onClick={() => router.push('/dat-lich')} className="text-gray-400 hover:text-red-700">➜</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUY TRÌNH LÀM VIỆC */}
      <section id="quy-trinh" className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Quy trình làm việc chuyên nghiệp</h2>
          <p className="text-gray-500 text-sm mb-12">5 bước đơn giản để bắt đầu cuộc sống mới</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { step: "1", title: "Tiếp Nhận", desc: "Ghi nhận thông tin qua hotline hoặc form" },
              { step: "2", title: "Khảo Sát", desc: "Đánh giá khối lượng đồ đạc & báo giá" },
              { step: "3", title: "Ký Hợp Đồng", desc: "Thống nhất phương án & thời gian" },
              { step: "4", title: "Vận Chuyển", desc: "Thực hiện đóng gói & di dời an toàn" },
              { step: "5", title: "Nghiệm Thu", desc: "Khách hàng kiểm tra & thanh toán" }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center space-y-2">
                <div className="w-10 h-10 bg-red-700 text-white rounded-full flex items-center justify-center font-bold">{item.step}</div>
                <h4 className="font-bold text-sm pt-2">{item.title}</h4>
                <p className="text-xs text-gray-500 px-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}