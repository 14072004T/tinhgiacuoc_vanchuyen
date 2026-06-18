'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { User, Phone, MapPin, Calendar, Clock, Clipboard, Box, PlusCircle, Check, ShieldCheck, HelpCircle, CircleDot } from 'lucide-react';
import AddressAutocomplete from '../components/AddressAutocomplete';
import { VehicleIcon, getVehicleIconType } from '../components/VehicleIcon';

export default function DatLich() {
  const router = useRouter();

  // Booking fields state
  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [senderAddress, setSenderAddress] = useState('');
  const [senderCoords, setSenderCoords] = useState<{lat: number; lon: number} | null>(null);
  
  const [receiverName, setReceiverName] = useState('');
  const [receiverPhone, setReceiverPhone] = useState('');
  const [receiverAddress, setReceiverAddress] = useState('');
  const [receiverCoords, setReceiverCoords] = useState<{lat: number; lon: number} | null>(null);
  
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('Sáng (07:00 - 11:00)');
  const [notes, setNotes] = useState('');
  
  // Extra services state
  const [extraServices, setExtraServices] = useState({ 
    bocXep: true, 
    carton: false, 
    mangPE: false 
  });

  // Vehicle information state
  const [vehicleInfo, setVehicleInfo] = useState({
    type: 'Xe tải 500kg',
    distance: 10.5,
    basePrice: 228000,
    icon: 'truck-sm',
    dimensions: '2m x 1.3m x 1.3m'
  });

  const [loading, setLoading] = useState(true);

  // Load previous search/order data from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedOrder = localStorage.getItem('shipping_order');
      const savedSearch = localStorage.getItem('shipping_search');
      
      if (savedOrder) {
        const order = JSON.parse(savedOrder);
        setSenderAddress(order.departure || '');
        setReceiverAddress(order.destination || '');
        setSenderCoords(order.departureCoords || null);
        setReceiverCoords(order.destinationCoords || null);
        
        let dimensions = '2m x 1.3m x 1.3m';
        if (order.vehicle === 'Xe tải 1000kg') dimensions = '3m x 1.6m x 1.6m';
        else if (order.vehicle === 'Xe tải 2000kg') dimensions = '4.3m x 1.8m x 1.8m';
        else if (order.vehicle === 'Xe máy') dimensions = 'Thùng nhỏ gọn';

        setVehicleInfo({
          type: order.vehicle || 'Xe tải 500kg',
          distance: order.distance || 10.5,
          basePrice: order.basePrice || 228000,
          icon: order.icon || 'truck-sm',
          dimensions: dimensions
        });
      } else if (savedSearch) {
        const search = JSON.parse(savedSearch);
        setSenderAddress(search.departure || '');
        setReceiverAddress(search.destination || '');
        setSenderCoords(search.departureCoords || null);
        setReceiverCoords(search.destinationCoords || null);
        
        let basePrice = 228000;
        let dimensions = '2m x 1.3m x 1.3m';
        if (search.vehicle === 'Xe tải 1000kg') {
          basePrice = 297500;
          dimensions = '3m x 1.6m x 1.6m';
        } else if (search.vehicle === 'Xe tải 2000kg') {
          basePrice = 430000;
          dimensions = '4.3m x 1.8m x 1.8m';
        } else if (search.vehicle === 'Xe máy') {
          basePrice = 57500;
          dimensions = 'Thùng nhỏ gọn';
        }

        setVehicleInfo({
          type: search.vehicle || 'Xe tải 500kg',
          distance: search.distance || 10.5,
          basePrice: basePrice,
          icon: search.vehicle === 'Xe máy' ? 'bike' : 'truck-sm',
          dimensions: dimensions
        });
      }

      // Pre-fill a default date (tomorrow)
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const yyyy = tomorrow.getFullYear();
      const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
      const dd = String(tomorrow.getDate()).padStart(2, '0');
      setBookingDate(`${yyyy}-${mm}-${dd}`);

      setLoading(false);
    }
  }, []);

  // Recalculate distance using Haversine formula
  const getHaversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return Math.round(R * c * 1.35 * 10) / 10;
  };

  // Pricing helper for distance updates
  const getRecalculatedBasePrice = (vehicleType: string, dist: number) => {
    let basePrice = 150000;
    let baseKm = 4;
    let kmPrice = 12000;

    if (vehicleType === 'Xe máy') {
      basePrice = 15000;
      baseKm = 2;
      kmPrice = 5000;
    } else if (vehicleType === 'Xe tải 1000kg') {
      basePrice = 200000;
      baseKm = 4;
      kmPrice = 15000;
    } else if (vehicleType === 'Xe tải 2000kg') {
      basePrice = 300000;
      baseKm = 4;
      kmPrice = 20000;
    }

    if (dist <= baseKm) return basePrice;
    return basePrice + Math.round((dist - baseKm) * kmPrice);
  };

  const handleUpdateFrom = (address: string, lat: number, lon: number) => {
    setSenderAddress(address);
    setSenderCoords({ lat, lon });
    if (receiverCoords) {
      const d = getHaversineDistance(lat, lon, receiverCoords.lat, receiverCoords.lon);
      const newBasePrice = getRecalculatedBasePrice(vehicleInfo.type, d);
      setVehicleInfo(v => ({ ...v, distance: d, basePrice: newBasePrice }));
    }
  };

  const handleUpdateTo = (address: string, lat: number, lon: number) => {
    setReceiverAddress(address);
    setReceiverCoords({ lat, lon });
    if (senderCoords) {
      const d = getHaversineDistance(senderCoords.lat, senderCoords.lon, lat, lon);
      const newBasePrice = getRecalculatedBasePrice(vehicleInfo.type, d);
      setVehicleInfo(v => ({ ...v, distance: d, basePrice: newBasePrice }));
    }
  };

  // Calculate pricing elements
  const transportCost = vehicleInfo.basePrice;
  const porterCost = extraServices.bocXep ? (vehicleInfo.type === 'Xe máy' ? 30000 : 300000) : 0;
  const cartonCost = extraServices.carton ? 150000 : 0;
  const peCost = extraServices.mangPE ? 80000 : 0;
  const tollFee = 0;
  const discountAmount = 25000;

  const totalCost = transportCost + porterCost + cartonCost + peCost + tollFee - discountAmount;

  // Handle Form Submission
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!senderName || !senderPhone || !senderAddress) {
      alert('Vui lòng điền đầy đủ thông tin Điểm đi (Người gửi)!');
      return;
    }
    if (!receiverName || !receiverPhone || !receiverAddress) {
      alert('Vui lòng điền đầy đủ thông tin Điểm đến (Người nhận)!');
      return;
    }
    if (!bookingDate) {
      alert('Vui lòng chọn ngày vận chuyển!');
      return;
    }

    // Create a unique random order ID #CNMN-XXXX
    const orderId = `CNMN-${Math.floor(1000 + Math.random() * 9000)}`;

    const finalOrderDetails = {
      orderId,
      bookingTimestamp: Date.now(),
      senderName,
      senderPhone,
      senderAddress,
      senderCoords,
      receiverName,
      receiverPhone,
      receiverAddress,
      receiverCoords,
      bookingDate,
      bookingTime,
      notes,
      vehicle: vehicleInfo.type,
      distance: vehicleInfo.distance,
      icon: vehicleInfo.icon,
      extraServices: {
        bocXep: extraServices.bocXep,
        carton: extraServices.carton,
        mangPE: extraServices.mangPE,
      },
      prices: {
        transportCost,
        porterCost,
        cartonCost,
        peCost,
        tollFee,
        discountAmount,
        totalCost
      }
    };

    if (typeof window !== 'undefined') {
      localStorage.setItem('completed_booking_order', JSON.stringify(finalOrderDetails));
      localStorage.setItem('shipping_order', JSON.stringify({
        departure: senderAddress,
        destination: receiverAddress,
        departureCoords: senderCoords,
        destinationCoords: receiverCoords,
        vehicle: vehicleInfo.type,
        distance: vehicleInfo.distance,
        basePrice: transportCost,
        porterPrice: porterCost,
        discountPrice: discountAmount,
        totalPrice: totalCost,
        icon: vehicleInfo.icon
      }));
    }

    // Redirect to Order Confirmation page
    router.push('/xac-nhan');
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-20 text-center text-slate-400 font-semibold text-sm">
        Đang tải thông tin đặt lịch...
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl space-y-8">
      <div className="border-b border-slate-200/60 pb-5">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Thông tin đặt xe</h1>
        <p className="text-slate-400 text-xs font-semibold mt-1">Cung cấp thông tin liên hệ và lịch trình chi tiết để hoàn tất dịch vụ vận chuyển.</p>
      </div>

      <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT PANEL: DETAILS FORM */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* SENDER & RECEIVER DETAILS */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 flex items-center space-x-2">
              <Clipboard className="w-5 h-5 text-red-600" />
              <span>Chi tiết người liên hệ</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Departure (Sender) */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 border-l-2 border-emerald-500 pl-2">
                  <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider flex items-center space-x-1"><CircleDot className="w-3 h-3" /><span>ĐIỂM ĐI (NGƯỜI GỬI)</span></span>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Họ và tên người gửi *</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Nhập họ tên người gửi" 
                      className="w-full pl-10 pr-3 py-2.5 text-xs text-slate-800 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-red-600 focus:bg-white rounded-xl focus:outline-none transition-all duration-200" 
                      required
                    />
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Số điện thoại *</label>
                  <div className="relative">
                    <input 
                      type="tel" 
                      value={senderPhone}
                      onChange={(e) => setSenderPhone(e.target.value)}
                      placeholder="Nhập số điện thoại gửi" 
                      className="w-full pl-10 pr-3 py-2.5 text-xs text-slate-800 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-red-600 focus:bg-white rounded-xl focus:outline-none transition-all duration-200" 
                      required
                    />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>
                <div className="relative z-30">
                  <AddressAutocomplete
                    value={senderAddress}
                    onChange={setSenderAddress}
                    placeholder="Nhập địa chỉ đi cụ thể..."
                    label="Địa chỉ lấy hàng *"
                    onSelect={handleUpdateFrom}
                    required
                  />
                </div>
              </div>

              {/* Destination (Receiver) */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2 border-l-2 border-red-500 pl-2">
                  <span className="text-[10px] text-red-600 font-bold uppercase tracking-wider flex items-center space-x-1"><CircleDot className="w-3 h-3" /><span>ĐIỂM ĐẾN (NGƯỜI NHẬN)</span></span>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Họ và tên người nhận *</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={receiverName}
                      onChange={(e) => setReceiverName(e.target.value)}
                      placeholder="Nhập họ tên người nhận" 
                      className="w-full pl-10 pr-3 py-2.5 text-xs text-slate-800 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-red-600 focus:bg-white rounded-xl focus:outline-none transition-all duration-200" 
                      required
                    />
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Số điện thoại *</label>
                  <div className="relative">
                    <input 
                      type="tel" 
                      value={receiverPhone}
                      onChange={(e) => setReceiverPhone(e.target.value)}
                      placeholder="Nhập số điện thoại nhận" 
                      className="w-full pl-10 pr-3 py-2.5 text-xs text-slate-800 bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-red-600 focus:bg-white rounded-xl focus:outline-none transition-all duration-200" 
                      required
                    />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  </div>
                </div>
                <div className="relative z-20">
                  <AddressAutocomplete
                    value={receiverAddress}
                    onChange={setReceiverAddress}
                    placeholder="Nhập địa chỉ nhận cụ thể..."
                    label="Địa chỉ giao hàng *"
                    onSelect={handleUpdateTo}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* DATE, TIME & BULKY ITEMS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Booking date & time slot */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center space-x-2">
                <Calendar className="w-4.5 h-4.5 text-red-600" />
                <span>Thời Gian Vận Chuyển</span>
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Ngày thực hiện *</label>
                  <input 
                    type="date" 
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 bg-slate-50 focus:outline-none focus:border-red-600 focus:bg-white transition-all"
                    required 
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Khung giờ</label>
                  <div className="relative">
                    <select 
                      value={bookingTime}
                      onChange={(e) => setBookingTime(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-800 bg-slate-50 focus:outline-none focus:border-red-600 focus:bg-white transition-all appearance-none"
                    >
                      <option>Sáng (07:00 - 11:00)</option>
                      <option>Trưa (11:00 - 15:00)</option>
                      <option>Chiều (15:00 - 19:00)</option>
                      <option>Tối (19:00 - 22:00)</option>
                    </select>
                    <Clock className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bulky items list */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center space-x-2">
                <Box className="w-4.5 h-4.5 text-red-600" />
                <span>Danh Sách Đồ Đạc</span>
              </h3>
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">Ghi chú đồ đạc cồng kềnh, dễ vỡ...</label>
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ghi chú các vật dụng cần bốc dọn đặc biệt, đồ dễ vỡ, đồ nội thất cồng kềnh..." 
                  rows={4.5}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-3 text-xs text-slate-800 bg-slate-50 focus:outline-none focus:border-red-600 focus:bg-white transition-all resize-none leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* EXTRA SERVICES */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center space-x-2">
              <PlusCircle className="w-5 h-5 text-red-600" />
              <span>Dịch Vụ Đi Kèm</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Porter service */}
              <div 
                onClick={() => setExtraServices({...extraServices, bocXep: !extraServices.bocXep})}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 text-left flex flex-col justify-between h-44 hover:shadow-md ${extraServices.bocXep ? 'border-red-600 bg-red-50/5/10 ring-4 ring-red-600/5' : 'border-slate-100 bg-white'}`}
              >
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800 text-xs uppercase tracking-wide">Bốc xếp trọn gói</span>
                    {extraServices.bocXep && <Check className="w-4 h-4 text-red-600 font-bold" />}
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium leading-relaxed mt-2.5">Có nhân viên chuyên nghiệp hỗ trợ khuân vác, đóng gói tại phòng và xếp lên xe cẩn thận.</p>
                </div>
                <p className="text-red-600 font-extrabold text-sm mt-3">+{vehicleInfo.type === 'Xe máy' ? '30.000đ' : '300.000đ'}</p>
              </div>

              {/* Carton service */}
              <div 
                onClick={() => setExtraServices({...extraServices, carton: !extraServices.carton})}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 text-left flex flex-col justify-between h-44 hover:shadow-md ${extraServices.carton ? 'border-red-600 bg-red-50/5/10 ring-4 ring-red-600/5' : 'border-slate-100 bg-white'}`}
              >
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800 text-xs uppercase tracking-wide">Thùng Carton</span>
                    {extraServices.carton && <Check className="w-4 h-4 text-red-600 font-bold" />}
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium leading-relaxed mt-2.5">Cung cấp bộ 10 thùng carton 5 lớp chuyên dụng siêu bền dai để đóng gói đồ đạc.</p>
                </div>
                <p className="text-red-600 font-extrabold text-sm mt-3">+150.000đ</p>
              </div>

              {/* PE wrap service */}
              <div 
                onClick={() => setExtraServices({...extraServices, mangPE: !extraServices.mangPE})}
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all duration-300 text-left flex flex-col justify-between h-44 hover:shadow-md ${extraServices.mangPE ? 'border-red-600 bg-red-50/5/10 ring-4 ring-red-600/5' : 'border-slate-100 bg-white'}`}
              >
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800 text-xs uppercase tracking-wide">Màng bọc PE</span>
                    {extraServices.mangPE && <Check className="w-4 h-4 text-red-600 font-bold" />}
                  </div>
                  <p className="text-[10px] text-slate-400 font-medium leading-relaxed mt-2.5">Bọc bảo vệ chống trầy xước tủ gỗ, bàn ghế, thiết bị gia dụng khi di chuyển.</p>
                </div>
                <p className="text-red-600 font-extrabold text-sm mt-3">+80.000đ</p>
              </div>
            </div>
          </div>
        </div>
 
        {/* RIGHT PANEL: COST SUMMARY & CONFIRM BUTTON */}
        <div className="lg:col-span-4 space-y-5">
          {/* VEHICLE SELECTED CARD */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3.5">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Phương tiện đã chọn</h4>
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-3xl shadow-inner">
                <span className="text-red-600"><VehicleIcon type={getVehicleIconType(vehicleInfo.type)} className="w-7 h-7" /></span>
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm leading-tight">{vehicleInfo.type}</p>
                <p className="text-[10px] text-slate-400 font-mono mt-1 font-semibold">{vehicleInfo.dimensions}</p>
              </div>
            </div>
          </div>

          {/* PRICING BREAKDOWN */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4 sticky top-24">
            <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide border-b border-slate-100 pb-3">Chi phí dự kiến</h3>
            <div className="text-xs space-y-3 text-slate-500 font-medium">
              <div className="flex justify-between">
                <span>Cước xe ({vehicleInfo.distance}km):</span>
                <span className="font-bold text-slate-800">{transportCost.toLocaleString('vi-VN')}đ</span>
              </div>
              {extraServices.bocXep && (
                <div className="flex justify-between">
                  <span>Dịch vụ bốc xếp:</span>
                  <span className="font-bold text-slate-800">
                    {(vehicleInfo.type === 'Xe máy' ? 30000 : 300000).toLocaleString('vi-VN')}đ
                  </span>
                </div>
              )}
              {extraServices.carton && (
                <div className="flex justify-between">
                  <span>Thùng Carton (10 chiếc):</span>
                  <span className="font-bold text-slate-800">150.000đ</span>
                </div>
              )}
              {extraServices.mangPE && (
                <div className="flex justify-between">
                  <span>Màng PE bảo vệ:</span>
                  <span className="font-bold text-slate-800">80.000đ</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Phí cầu đường/bến bãi:</span>
                <span className="font-bold text-slate-800">{tollFee.toLocaleString('vi-VN')}đ</span>
              </div>
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Khuyến mãi (GIAMGIA2026):</span>
                <span>-{discountAmount.toLocaleString('vi-VN')}đ</span>
              </div>
              <hr className="border-slate-100" />
              <div className="flex justify-between items-end pt-2">
                <div>
                  <p className="font-extrabold text-slate-800 text-xs">Tổng chi phí</p>
                  <p className="text-[9px] text-slate-400 font-bold mt-0.5">Không phát sinh</p>
                </div>
                <span className="font-extrabold text-red-600 text-xl">
                  {totalCost.toLocaleString('vi-VN')}đ
                </span>
              </div>
            </div>
            
            {/* SUBMIT BUTTON */}
            <button 
              type="submit" 
              className="w-full bg-gradient-to-r from-red-600 to-red-800 text-white font-extrabold py-3.5 rounded-xl text-center block hover:from-red-700 hover:to-red-900 transition-all uppercase shadow-md shadow-red-700/10 text-xs tracking-wider"
            >
              Xác Nhận Đặt Dịch Vụ
            </button>
            <p className="text-[9px] text-center text-slate-400 leading-relaxed pt-2 font-medium">
              Bằng việc nhấn nút, bạn đồng ý với <a href="#" className="text-red-600 underline font-bold hover:text-red-700">Điều khoản dịch vụ</a> vận chuyển của chúng tôi.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center space-y-1">
              <ShieldCheck className="w-5 h-5 text-emerald-500 mx-auto" />
              <p className="text-[10px] font-extrabold text-slate-800 uppercase tracking-wide">Bảo hiểm 100%</p>
              <p className="text-[9px] text-slate-400 font-medium">Cam kết đền bù toàn bộ tổn thất</p>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-center space-y-1">
              <HelpCircle className="w-5 h-5 text-indigo-500 mx-auto" />
              <p className="text-[10px] font-extrabold text-slate-800 uppercase tracking-wide">Hỗ trợ 24/7</p>
              <p className="text-[9px] text-slate-400 font-medium">Đường dây nóng hỗ trợ khẩn cấp</p>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}