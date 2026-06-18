'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Zap, CircleDollarSign, CheckCircle2, ChevronRight, Star, Quote } from 'lucide-react';
import AddressAutocomplete from './components/AddressAutocomplete';

export default function Home() {
  const router = useRouter();
  const [departure, setDeparture] = useState('');
  const [destination, setDestination] = useState('');
  const [departureCoords, setDepartureCoords] = useState<{lat: number; lon: number} | null>(null);
  const [destinationCoords, setDestinationCoords] = useState<{lat: number; lon: number} | null>(null);
  const [vehicle, setVehicle] = useState('Xe tải 500kg');
  const [distance, setDistance] = useState('');

  // Calculate distance using coordinates or fallback
  const getHaversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return Math.round(R * c * 1.35 * 10) / 10; // 1.35 road multiplier, rounded to 1 decimal place
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    
    let finalDistance = distance ? parseFloat(distance) : 10;
    
    if (departureCoords && destinationCoords) {
      finalDistance = getHaversineDistance(
        departureCoords.lat, 
        departureCoords.lon, 
        destinationCoords.lat, 
        destinationCoords.lon
      );
    } else {
      // General random fallback if coords aren't available
      finalDistance = Math.floor(Math.random() * 15) + 6;
    }
    
    // Save search data to localStorage
    if (typeof window !== 'undefined') {
      const searchData = {
        departure,
        destination,
        departureCoords,
        destinationCoords,
        vehicle,
        distance: finalDistance,
      };
      localStorage.setItem('shipping_search', JSON.stringify(searchData));
      localStorage.removeItem('shipping_order'); // Reset order to recalculate
    }
    
    // Redirect to calculation page
    router.push(`/tinh-gia?from=${encodeURIComponent(departure)}&to=${encodeURIComponent(destination)}&vehicle=${encodeURIComponent(vehicle)}&distance=${finalDistance}`);
  };

  return (
    <>
      {/* 1. HERO SECTION & FORM TÍNH GIÁ */}
      <section 
        className="relative py-24 min-h-[650px] flex items-center bg-slate-950 overflow-hidden" 
      >
        {/* Background visual asset image */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 scale-105 transition-transform duration-1000"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=80')` }}
        />
        {/* Deep blue/black radial gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 text-left">
            <span className="inline-flex items-center space-x-2 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              <span>Chuyên nghiệp & Tận tâm</span>
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white tracking-tight">
              Dịch vụ vận chuyển <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-400 to-red-600">
                uy tín hàng đầu
              </span>
            </h1>
            
            <p className="text-slate-300 text-base md:text-lg max-w-xl font-medium leading-relaxed">
              Chúng tôi mang đến giải pháp chuyển nhà, văn phòng trọn gói tối ưu. Tiết kiệm thời gian, bảo toàn tài sản và mang lại sự an tâm tuyệt đối.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => router.push('/dat-lich')} 
                className="bg-gradient-to-r from-red-600 to-red-800 text-white font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-red-700/20 hover:from-red-700 hover:to-red-900 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Đặt Lịch Ngay
              </button>
              <a 
                href="#services" 
                className="bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold px-7 py-3.5 rounded-xl backdrop-blur-sm transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Xem Bảng Giá
              </a>
            </div>
          </div>

          {/* Quick Pricing Calculator Form Card */}
          <div className="lg:col-span-5 bg-white/95 backdrop-blur-md p-8 rounded-2xl shadow-2xl border border-white/30 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-lg font-bold text-slate-800">Tính Giá Nhanh</h3>
              <p className="text-xs text-slate-400 font-medium mt-1">Nhập thông tin nhận báo giá ước tính ngay lập tức</p>
            </div>
            
            <form onSubmit={handleCalculate} className="space-y-4">
              <AddressAutocomplete
                value={departure}
                onChange={setDeparture}
                placeholder="Nhập địa chỉ đi cụ thể..."
                label="Điểm đi (Pickup)"
                onSelect={(address, lat, lon) => {
                  setDeparture(address);
                  setDepartureCoords({ lat, lon });
                }}
                required
              />

              <AddressAutocomplete
                value={destination}
                onChange={setDestination}
                placeholder="Nhập địa chỉ đến cụ thể..."
                label="Điểm đến (Destination)"
                onSelect={(address, lat, lon) => {
                  setDestination(address);
                  setDestinationCoords({ lat, lon });
                }}
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Loại xe</label>
                  <select 
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-3 text-sm text-slate-700 bg-slate-50 focus:outline-none focus:border-red-600 focus:bg-white transition-all duration-200"
                  >
                    <option>Xe máy</option>
                    <option>Xe tải 500kg</option>
                    <option>Xe tải 1000kg</option>
                    <option>Xe tải 2000kg</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Khoảng cách (km)</label>
                  <input 
                    type="number" 
                    value={distance}
                    onChange={(e) => setDistance(e.target.value)}
                    placeholder="Tự động tính toán" 
                    className="w-full border border-slate-200 rounded-xl px-3 py-3 text-sm text-slate-700 bg-slate-50 focus:outline-none focus:border-red-600 focus:bg-white transition-all duration-200" 
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-red-600 to-red-800 text-white font-bold py-3.5 rounded-xl hover:from-red-700 hover:to-red-900 transition-all duration-200 shadow-md shadow-red-700/10 uppercase text-xs tracking-wider font-extrabold"
              >
                Nhận báo giá ước tính
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 2. TẠI SAO CHỌN CHÚNG TÔI */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Tại sao chọn Chuyển Nhà Miền Nam?</h2>
            <p className="text-slate-400 text-sm font-medium">Cam kết chất lượng dịch vụ vận chuyển chuyên nghiệp vượt trội</p>
            <div className="w-12 h-1 bg-red-600 mx-auto rounded-full mt-3"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-slate-50/50 hover:bg-slate-50 rounded-2xl border border-slate-100/80 hover:border-slate-200/60 shadow-sm transition-all duration-300 hover:scale-[1.02] flex flex-col space-y-4">
              <div className="w-12 h-12 bg-red-50 text-red-600 flex items-center justify-center rounded-xl shadow-inner">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Uy Tín Tuyệt Đối</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Hơn 10 năm kinh nghiệm trong ngành vận tải tại TP.HCM. Cam kết đền bù 100% giá trị tài sản nếu xảy ra trầy xước, hư hỏng trong quá trình di dời.
              </p>
            </div>
            
            <div className="p-8 bg-slate-50/50 hover:bg-slate-50 rounded-2xl border border-slate-100/80 hover:border-slate-200/60 shadow-sm transition-all duration-300 hover:scale-[1.02] flex flex-col space-y-4">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 flex items-center justify-center rounded-xl shadow-inner">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Nhanh Chóng & Chu Đáo</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Hệ thống xe tải phân bổ khắp quận huyện, có mặt sau 30 phút đặt lịch. Đội ngũ nhân viên đóng gói bốc vác tác phong khoa học, lễ phép, tận tình.
              </p>
            </div>
            
            <div className="p-8 bg-slate-50/50 hover:bg-slate-50 rounded-2xl border border-slate-100/80 hover:border-slate-200/60 shadow-sm transition-all duration-300 hover:scale-[1.02] flex flex-col space-y-4">
              <div className="w-12 h-12 bg-emerald-50 text-emerald-600 flex items-center justify-center rounded-xl shadow-inner">
                <CircleDollarSign className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800">Tiết Kiệm Chi Phí</h3>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                Cung cấp báo giá trọn gói trực tuyến chính xác tuyệt đối. Cam kết không phát sinh bất kỳ khoản phụ phí ngoài hợp đồng nào.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DỊCH VỤ VẬN CHUYỂN CHUYÊN NGHIỆP */}
      <section id="services" className="py-24 bg-slate-50 border-y border-slate-200/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Dịch vụ vận chuyển chuyên nghiệp</h2>
              <p className="text-slate-400 text-sm font-medium mt-1">Chúng tôi cung cấp đa dạng giải pháp đóng gói di dời để đáp ứng mọi nhu cầu.</p>
            </div>
            <a href="/dat-lich" className="inline-flex items-center space-x-1 text-red-600 font-bold text-sm hover:text-red-700 transition">
              <span>Liên hệ báo giá dịch vụ</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Item 1 */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-100 overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:scale-[1.01]">
              <div className="h-52 bg-slate-200 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" 
                  alt="Chuyển nhà trọn gói" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <span className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-red-800 text-white text-xs px-3 py-1.5 rounded-lg font-bold shadow-md">Phổ biến</span>
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-slate-800">Chuyển Nhà Trọn Gói</h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                    Khảo sát, phân loại đồ đạc, đóng gói hộp carton, bọc màng PE, tháo lắp tủ gỗ bàn ghế, vận chuyển an toàn sang nơi ở mới.
                  </p>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-100 text-sm">
                  <span className="text-red-600 font-extrabold text-base">Từ 590.000đ</span>
                  <button 
                    onClick={() => router.push('/dat-lich')} 
                    className="w-8 h-8 rounded-full bg-slate-50 text-slate-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Item 2 */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-100 overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:scale-[1.01]">
              <div className="h-52 bg-slate-200 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80" 
                  alt="Chuyển văn phòng" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-slate-800">Chuyển Văn Phòng</h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                    Giải pháp tối ưu di dời hệ thống máy tính, tài liệu, tủ kệ, bàn ghế văn phòng nhanh gọn ngoài giờ hành chính để duy trì hoạt động liên tục.
                  </p>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-100 text-sm">
                  <span className="text-red-600 font-extrabold text-base">Liên hệ báo giá</span>
                  <button 
                    onClick={() => router.push('/dat-lich')} 
                    className="w-8 h-8 rounded-full bg-slate-50 text-slate-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Item 3 */}
            <div className="bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-100 overflow-hidden flex flex-col justify-between group transition-all duration-300 hover:scale-[1.01]">
              <div className="h-52 bg-slate-200 relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80" 
                  alt="Thuê xe tải vận chuyển" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-slate-800">Cho Thuê Xe Tải</h3>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                    Hệ thống xe tải đời mới 500kg - 10 tấn chất lượng cao. Tài xế giàu kinh nghiệm, rành đường, hỗ trợ nhanh chóng mọi lộ trình.
                  </p>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-slate-100 text-sm">
                  <span className="text-red-600 font-extrabold text-base">Chỉ từ 290.000đ</span>
                  <button 
                    onClick={() => router.push('/dat-lich')} 
                    className="w-8 h-8 rounded-full bg-slate-50 text-slate-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUY TRÌNH LÀM VIỆC */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Quy trình làm việc chuyên nghiệp</h2>
            <p className="text-slate-400 text-sm font-medium">5 bước đơn giản để thực hiện trọn gói quy trình vận chuyển</p>
            <div className="w-12 h-1 bg-red-600 mx-auto rounded-full mt-3"></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
            {[
              { step: "01", title: "Tiếp Nhận", desc: "Ghi nhận địa chỉ và nhu cầu vận chuyển nhanh." },
              { step: "02", title: "Khảo Sát", desc: "Đánh giá đồ đạc thực tế, chọn xe phù hợp." },
              { step: "03", title: "Ký Hợp Đồng", desc: "Thống nhất phương án và ký cam kết đền bù." },
              { step: "04", title: "Vận Chuyển", desc: "Nhân viên đóng gói, khuân vác, di dời an toàn." },
              { step: "05", title: "Nghiệm Thu", desc: "Khách hàng kiểm kê lại tài sản và thanh toán." }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center space-y-3 p-4 bg-slate-50 rounded-2xl relative border border-slate-100 hover:border-slate-200 transition-all">
                <span className="text-2xl font-extrabold text-red-600/20 absolute top-4 right-4">{item.step}</span>
                <div className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center font-bold shadow-md shadow-red-700/10 text-sm">
                  {idx + 1}
                </div>
                <h4 className="font-bold text-slate-800 pt-2 text-sm">{item.title}</h4>
                <p className="text-xs text-slate-400 font-medium leading-relaxed px-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. KHÁCH HÀNG NÓI GÌ VỀ CHÚNG TÔI */}
      <section className="py-24 bg-slate-50 border-t border-slate-200/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Đánh giá từ khách hàng</h2>
            <p className="text-slate-400 text-sm font-medium">Nhận xét thực tế từ các gia đình và đối tác doanh nghiệp</p>
            <div className="w-12 h-1 bg-red-600 mx-auto rounded-full mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Chị Minh Anh",
                role: "Chung cư Him Lam, Quận 7",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80",
                text: "Tôi chuyển căn hộ 3 phòng ngủ, đồ đạc rất nhiều đồ dễ vỡ. Đội ngũ nhân viên bọc xốp bóng rất tỉ mỉ, khuân vác chuyên nghiệp lên tầng cao không sứt mẻ gì. Rất tin tưởng!"
              },
              {
                name: "Anh Hoàng Nam",
                role: "Giám Đốc Startup TechLand",
                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
                text: "Chuyển văn phòng công ty trọn gói rất nhanh. Các bạn tháo lắp bàn ghế và hệ thống tủ đựng hồ sơ vô cùng cẩn thận, sắp xếp đúng thứ tự. Vận chuyển ngoài giờ không ảnh hưởng gì tới hoạt động chung."
              },
              {
                name: "Gia đình Anh Bảo",
                role: "Thành Phố Thủ Đức",
                avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
                text: "Thích nhất là tính minh bạch. Báo giá ban đầu trực tuyến thế nào khi hoàn thành thu đúng như vậy, không phát sinh chi phí khuân vác hay giờ dây thun. Sẽ giới thiệu cho người quen."
              }
            ].map((user, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md border border-slate-100 space-y-6 flex flex-col justify-between relative transition-all duration-300">
                <Quote className="w-8 h-8 text-red-500/10 absolute top-6 right-6" />
                <p className="text-slate-500 text-sm font-medium leading-relaxed italic">
                  "{user.text}"
                </p>
                <div className="flex items-center space-x-3.5 pt-4 border-t border-slate-100">
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover shadow-sm border border-slate-100" />
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm leading-tight">{user.name}</h4>
                    <p className="text-slate-400 text-xs mt-0.5 font-medium">{user.role}</p>
                  </div>
                  <div className="ml-auto flex text-amber-500 space-x-0.5 shrink-0">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}