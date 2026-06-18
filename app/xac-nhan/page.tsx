'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, Truck, MapPin, CreditCard, Banknote, Smartphone, Lock, ChevronRight, Package, Users, ShieldCheck } from 'lucide-react';
import { VehicleIcon, getVehicleIconType, VehicleIconType } from '../components/VehicleIcon';

interface OrderDetails {
  orderId: string;
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  bookingDate: string;
  bookingTime: string;
  notes: string;
  vehicle: string;
  distance: number;
  icon: string;
  extraServices: {
    bocXep: boolean;
    carton: boolean;
    mangPE: boolean;
  };
  prices: {
    transportCost: number;
    porterCost: number;
    cartonCost: number;
    peCost: number;
    tollFee: number;
    discountAmount: number;
    totalCost: number;
  };
}

export default function XacNhanDonHang() {
  const router = useRouter();
  const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'bank' | 'wallet' | 'cash'>('bank');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedData = localStorage.getItem('completed_booking_order');
      if (savedData) {
        setOrderDetails(JSON.parse(savedData));
      } else {
        // Fallback mock order if visited directly without previous steps
        const mockOrder: OrderDetails = {
          orderId: 'CNMN-8892',
          senderName: 'Lê Hoàng Nam',
          senderPhone: '0912345678',
          senderAddress: 'Lô C, Chung cư Him Lam, Quận 7, TP.HCM',
          receiverName: 'Nguyễn Minh Anh',
          receiverPhone: '0987654321',
          receiverAddress: '128 Phan Xích Long, Quận Phú Nhuận, TP.HCM',
          bookingDate: '2026-06-19',
          bookingTime: 'Sáng (07:00 - 11:00)',
          notes: 'Nhiều đồ gỗ, tủ quần áo lớn cần bọc màng PE cẩn thận.',
          vehicle: 'Xe tải 1000kg',
          distance: 7.0,
          icon: 'truck-sm',
          extraServices: {
            bocXep: true,
            carton: true,
            mangPE: false
          },
          prices: {
            transportCost: 245000,
            porterCost: 300000,
            cartonCost: 150000,
            peCost: 0,
            tollFee: 0,
            discountAmount: 25000,
            totalCost: 670000
          }
        };
        setOrderDetails(mockOrder);
      }
    }
  }, []);

  if (!orderDetails) {
    return (
      <div className="container mx-auto px-4 py-20 text-center text-slate-400 font-semibold text-sm">
        Đang tải thông tin hóa đơn...
      </div>
    );
  }

  const handleCompletePayment = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('active_tracking_order', JSON.stringify(orderDetails));
    }
    router.push('/theo-doi');
  };

  // Build the list of extra services for UI
  const selectedExtras: string[] = [];
  if (orderDetails.extraServices.bocXep) selectedExtras.push('Bốc xếp (2 người)');
  if (orderDetails.extraServices.carton) selectedExtras.push('Thùng Carton (10 cái)');
  if (orderDetails.extraServices.mangPE) selectedExtras.push('Màng PE bảo vệ');

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl space-y-8">
      {/* Page Header */}
      <div className="border-b border-slate-200/60 pb-5">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">Xác nhận đơn hàng</h1>
        <p className="text-slate-400 text-xs font-semibold mt-1">Vui lòng kiểm tra kỹ thông tin và lựa chọn phương thức thanh toán phù hợp.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT PANEL: JOURNEY & PRICE DETAIL */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* JOURNEY SUMMARY */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex flex-wrap justify-between items-center gap-3">
              <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center space-x-2">
                <Truck className="w-4 h-4 text-red-600" />
                <span>Tóm tắt hành trình</span>
              </h3>
              <span className="bg-gradient-to-r from-red-600 to-red-800 text-white text-[10px] font-extrabold px-3.5 py-1.5 rounded-lg uppercase tracking-wider shadow-sm">
                Mã Đơn: #{orderDetails.orderId}
              </span>
            </div>
            
            <div className="p-6 space-y-6">
              {/* Route checkpoints */}
              <div className="relative pl-6 border-l border-dashed border-slate-200 space-y-7">
                {/* Start node */}
                <div className="relative">
                  <div className="absolute -left-[27px] top-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white shadow"></div>
                  <span className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider block">Điểm đi</span>
                  <p className="font-bold text-slate-800 text-sm mt-1 leading-snug">{orderDetails.senderAddress}</p>
                  <p className="text-xs text-slate-400 mt-1.5 font-semibold">Người gửi: {orderDetails.senderName} ({orderDetails.senderPhone})</p>
                </div>
                {/* End node */}
                <div className="relative">
                  <div className="absolute -left-[27px] top-0.5 w-3 h-3 bg-red-600 rounded-full border-2 border-white shadow"></div>
                  <span className="text-[9px] text-red-600 font-bold uppercase tracking-wider block">Điểm đến</span>
                  <p className="font-bold text-slate-800 text-sm mt-1 leading-snug">{orderDetails.receiverAddress}</p>
                  <p className="text-xs text-slate-400 mt-1.5 font-semibold">Người nhận: {orderDetails.receiverName} ({orderDetails.receiverPhone})</p>
                </div>
              </div>

              <hr className="border-slate-100" />

              {/* Vehicle & services details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-50 p-4 rounded-xl flex items-center space-x-3 border border-slate-100">
                  <span className="p-2 bg-white rounded-xl border border-slate-100 shadow-inner text-red-600"><VehicleIcon type={(orderDetails.icon as VehicleIconType) || getVehicleIconType(orderDetails.vehicle)} className="w-6 h-6" /></span>
                  <div>
                    <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Loại xe</p>
                    <p className="font-bold text-slate-800 mt-0.5 text-sm">{orderDetails.vehicle}</p>
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl flex items-center space-x-3 border border-slate-100">
                  <div className="text-3xl p-1 bg-white rounded-xl border border-slate-100 shadow-inner flex items-center justify-center">
                    <Package className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Dịch vụ đi kèm</p>
                    <p className="font-bold text-slate-800 mt-0.5 text-sm">
                      {selectedExtras.length > 0 ? selectedExtras.join(', ') : 'Không sử dụng thêm'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* PRICING TABLE */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-3 flex items-center space-x-2">
              <CreditCard className="w-4.5 h-4.5 text-red-600" />
              <span>Chi tiết giá</span>
            </h3>
            <div className="text-xs space-y-3 text-slate-500 font-medium">
              <div className="flex justify-between">
                <span>Cước xe vận chuyển ({orderDetails.distance}km):</span>
                <span className="font-bold text-slate-800">
                  {orderDetails.prices.transportCost.toLocaleString('vi-VN')}đ
                </span>
              </div>
              {orderDetails.extraServices.bocXep && (
                <div className="flex justify-between">
                  <span>Phí bốc xếp nhân viên:</span>
                  <span className="font-bold text-slate-800">
                    {orderDetails.prices.porterCost.toLocaleString('vi-VN')}đ
                  </span>
                </div>
              )}
              {(orderDetails.extraServices.carton || orderDetails.extraServices.mangPE) && (
                <div className="flex justify-between">
                  <span>Vật tư đóng gói (Thùng, Màng PE):</span>
                  <span className="font-bold text-slate-800">
                    {((orderDetails.prices.cartonCost || 0) + (orderDetails.prices.peCost || 0)).toLocaleString('vi-VN')}đ
                  </span>
                </div>
              )}
              {orderDetails.prices.tollFee > 0 && (
                <div className="flex justify-between">
                  <span>Phí cầu đường/bến bãi:</span>
                  <span className="font-bold text-slate-800">
                    {orderDetails.prices.tollFee.toLocaleString('vi-VN')}đ
                  </span>
                </div>
              )}
              {orderDetails.prices.discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Khuyến mãi (GIAMGIA2026):</span>
                  <span>-{orderDetails.prices.discountAmount.toLocaleString('vi-VN')}đ</span>
                </div>
              )}
              <hr className="border-slate-100" />
              <div className="flex justify-between items-center pt-2">
                <span className="font-extrabold text-slate-800 text-base">Tổng cộng:</span>
                <span className="font-extrabold text-red-600 text-2xl">
                  {orderDetails.prices.totalCost.toLocaleString('vi-VN')}đ
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: PAYMENT METHOD & SUBMIT */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <h3 className="font-bold text-slate-800 text-sm border-b border-slate-100 pb-3 flex items-center space-x-2">
              <Banknote className="w-4.5 h-4.5 text-red-600" />
              <span>Phương thức thanh toán</span>
            </h3>

            {/* PAYMENT SELECTOR */}
            <div className="space-y-3">
              {/* Bank Transfer */}
              <div 
                onClick={() => setPaymentMethod('bank')}
                className={`p-4 rounded-xl border-2 cursor-pointer flex justify-between items-center transition-all duration-200 ${paymentMethod === 'bank' ? 'border-red-600 bg-red-50/10 ring-4 ring-red-600/5' : 'border-slate-100 hover:bg-slate-50'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-inner ${paymentMethod === 'bank' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'}`}>
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-800">Chuyển khoản ngân hàng</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">Quét mã QR để thanh toán nhanh</p>
                  </div>
                </div>
                {paymentMethod === 'bank' && (
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                )}
              </div>

              {/* E-Wallet */}
              <div 
                onClick={() => setPaymentMethod('wallet')}
                className={`p-4 rounded-xl border-2 cursor-pointer flex justify-between items-center transition-all duration-200 ${paymentMethod === 'wallet' ? 'border-red-600 bg-red-50/10 ring-4 ring-red-600/5' : 'border-slate-100 hover:bg-slate-50'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-inner ${paymentMethod === 'wallet' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'}`}>
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-800">Ví điện tử</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">Momo, VNPay, ZaloPay</p>
                  </div>
                </div>
                {paymentMethod === 'wallet' && (
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                )}
              </div>

              {/* Cash */}
              <div 
                onClick={() => setPaymentMethod('cash')}
                className={`p-4 rounded-xl border-2 cursor-pointer flex justify-between items-center transition-all duration-200 ${paymentMethod === 'cash' ? 'border-red-600 bg-red-50/10 ring-4 ring-red-600/5' : 'border-slate-100 hover:bg-slate-50'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-inner ${paymentMethod === 'cash' ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-400'}`}>
                    <Banknote className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-800">Tiền mặt</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-semibold">Thanh toán sau khi hoàn tất</p>
                  </div>
                </div>
                {paymentMethod === 'cash' && (
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0" />
                )}
              </div>
            </div>

            {/* DETAIL CARDS BASED ON SELECTION */}
            {paymentMethod === 'bank' && (
              <div className="border border-dashed border-red-200/60 rounded-xl p-5 bg-red-50/5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  {/* QR Code */}
                  <div className="sm:col-span-5 flex flex-col items-center">
                    <div className="border border-slate-200 p-2.5 bg-white rounded-xl shadow-sm">
                      <svg width="120" height="120" viewBox="0 0 100 100" className="mx-auto">
                        <rect width="100" height="100" fill="#fff" />
                        <rect x="5" y="5" width="25" height="25" fill="#b91c1c" />
                        <rect x="9" y="9" width="17" height="17" fill="#fff" />
                        <rect x="13" y="13" width="9" height="9" fill="#b91c1c" />
                        <rect x="70" y="5" width="25" height="25" fill="#b91c1c" />
                        <rect x="74" y="9" width="17" height="17" fill="#fff" />
                        <rect x="78" y="13" width="9" height="9" fill="#b91c1c" />
                        <rect x="5" y="70" width="25" height="25" fill="#b91c1c" />
                        <rect x="9" y="74" width="17" height="17" fill="#fff" />
                        <rect x="13" y="78" width="9" height="9" fill="#b91c1c" />
                        <rect x="40" y="10" width="5" height="15" fill="#1e293b" />
                        <rect x="50" y="5" width="10" height="5" fill="#1e293b" />
                        <rect x="45" y="25" width="15" height="5" fill="#1e293b" />
                        <rect x="10" y="40" width="15" height="5" fill="#1e293b" />
                        <rect x="5" y="50" width="5" height="15" fill="#1e293b" />
                        <rect x="20" y="55" width="10" height="5" fill="#1e293b" />
                        <rect x="40" y="40" width="20" height="20" fill="#b91c1c" rx="4" />
                        <text x="50" y="54" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle">CNMN</text>
                        <rect x="70" y="40" width="5" height="15" fill="#1e293b" />
                        <rect x="80" y="50" width="15" height="5" fill="#1e293b" />
                        <rect x="90" y="40" width="5" height="25" fill="#1e293b" />
                        <rect x="40" y="70" width="15" height="5" fill="#1e293b" />
                        <rect x="45" y="80" width="5" height="15" fill="#1e293b" />
                        <rect x="60" y="75" width="15" height="10" fill="#1e293b" />
                        <rect x="80" y="70" width="10" height="10" fill="#1e293b" />
                        <rect x="75" y="85" width="20" height="5" fill="#1e293b" />
                      </svg>
                    </div>
                    <span className="text-[9px] text-slate-400 mt-2 text-center uppercase tracking-wider font-bold">Quét QR chuyển nhanh</span>
                  </div>

                  {/* Transfer credentials */}
                  <div className="sm:col-span-7 space-y-3 text-xs">
                    <div className="bg-red-50/30 p-3 rounded-xl border border-red-100/50">
                      <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Nội dung chuyển khoản</p>
                      <p className="font-extrabold text-red-600 text-sm mt-1">CNMN {orderDetails.orderId}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Số tài khoản</p>
                      <p className="font-bold text-slate-800 mt-0.5 text-sm">1903 4567 890 012</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Ngân hàng</p>
                      <p className="font-bold text-slate-800 mt-0.5">Techcombank</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-slate-400 uppercase font-bold tracking-wider">Chủ tài khoản</p>
                      <p className="font-bold text-slate-800 mt-0.5">CONG TY CHUYEN NHA MIEN NAM</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'wallet' && (
              <div className="border border-dashed border-slate-200 rounded-xl p-6 bg-slate-50 text-center space-y-3 text-xs">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mx-auto shadow-inner">
                  <Smartphone className="w-6 h-6 text-indigo-600" />
                </div>
                <p className="font-bold text-slate-700 text-sm">Liên kết ví điện tử</p>
                <p className="text-slate-400 leading-relaxed max-w-[280px] mx-auto font-medium">Mã QR ví Momo, VNPay hoặc ZaloPay sẽ tự động sinh khi bạn xác nhận thanh toán.</p>
              </div>
            )}

            {paymentMethod === 'cash' && (
              <div className="border border-dashed border-slate-200 rounded-xl p-6 bg-slate-50 text-center space-y-3 text-xs">
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mx-auto shadow-inner">
                  <Users className="w-6 h-6 text-emerald-600" />
                </div>
                <p className="font-bold text-slate-700 text-sm">Thanh toán tiền mặt</p>
                <p className="text-slate-400 leading-relaxed max-w-[280px] mx-auto font-medium">Bạn có thể thanh toán tiền mặt trực tiếp cho tài xế sau khi đồ đạc đã được giao nhận nghiệm thu hoàn chỉnh.</p>
              </div>
            )}

            {/* ACTION FOOTER */}
            <div className="space-y-3 pt-2">
              <button 
                onClick={handleCompletePayment}
                className="w-full bg-gradient-to-r from-red-600 to-red-800 text-white font-extrabold py-3.5 rounded-xl text-center hover:from-red-700 hover:to-red-900 transition-all uppercase shadow-md shadow-red-700/10 text-xs tracking-wider flex items-center justify-center space-x-2 transform hover:scale-[1.01] active:scale-[0.99]"
              >
                <span>Thanh toán & Theo dõi lộ trình</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="text-[9px] text-center text-slate-400 flex items-center justify-center space-x-1 font-medium">
                <Lock className="w-3 h-3" />
                <span>Thông tin được bảo mật theo tiêu chuẩn quốc tế. Chấp nhận </span>
                <a href="#" className="text-red-600 underline font-bold hover:text-red-700">Điều khoản</a>
              </div>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-2 gap-3.5">
            <div className="bg-white border border-slate-100 p-4 rounded-2xl text-center space-y-1.5 shadow-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-500 mx-auto" />
              <p className="text-[10px] font-extrabold text-slate-800 uppercase tracking-wide">Bảo hiểm 100%</p>
              <p className="text-[9px] text-slate-400 font-medium">Cam kết đền bù toàn bộ nếu hư hỏng</p>
            </div>
            <div className="bg-white border border-slate-100 p-4 rounded-2xl text-center space-y-1.5 shadow-sm">
              <Lock className="w-5 h-5 text-indigo-500 mx-auto" />
              <p className="text-[10px] font-extrabold text-slate-800 uppercase tracking-wide">Bảo mật tuyệt đối</p>
              <p className="text-[9px] text-slate-400 font-medium">Mã hoá giao dịch theo chuẩn SSL</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
