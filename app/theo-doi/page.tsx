'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Truck, Phone, MessageSquare, MapPin, AlertTriangle, ShieldCheck, Sun, Compass, Navigation, Info, XCircle, Timer, CheckCircle2, User, Star, Thermometer, Check } from 'lucide-react';
import { VehicleIcon, getVehicleIconType } from '../components/VehicleIcon';

interface TrackingOrder {
  orderId: string;
  senderName: string;
  senderPhone: string;
  senderAddress: string;
  senderCoords?: { lat: number; lon: number };
  receiverName: string;
  receiverPhone: string;
  receiverAddress: string;
  receiverCoords?: { lat: number; lon: number };
  bookingDate: string;
  bookingTime: string;
  notes: string;
  vehicle: string;
  distance: number;
  icon: string;
  bookingTimestamp?: number;
  prices: {
    totalCost: number;
  };
}

export default function TheoDoiHanhTrinh() {
  const router = useRouter();
  const [order, setOrder] = useState<TrackingOrder | null>(null);
  const [currentStep, setCurrentStep] = useState(3);
  const [cancelSecondsLeft, setCancelSecondsLeft] = useState<number>(0);
  const [isCancelled, setIsCancelled] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const CANCEL_WINDOW_SECONDS = 5 * 60; // 5 minutes

  const [fromCoords, setFromCoords] = useState<{lat: number; lon: number}>({ lat: 10.781878, lon: 106.632297 });
  const [toCoords, setToCoords] = useState<{lat: number; lon: number}>({ lat: 10.778132, lon: 106.701886 });

  const mapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const polylineRef = useRef<any>(null);
  const driverMarkerRef = useRef<any>(null);

  // Mock driver details
  const driver = {
    name: 'Nguyễn Văn Nam',
    licensePlate: '51D - 482.31',
    rating: 4.9,
    phone: '0937666323'
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const activeOrder = localStorage.getItem('active_tracking_order');
      const completedOrder = localStorage.getItem('completed_booking_order');
      
      let parsedOrder: TrackingOrder | null = null;
      if (activeOrder) {
        parsedOrder = JSON.parse(activeOrder);
      } else if (completedOrder) {
        parsedOrder = JSON.parse(completedOrder);
      }
      
      if (parsedOrder) {
        setOrder(parsedOrder);
        if (parsedOrder.senderCoords) {
          setFromCoords(parsedOrder.senderCoords);
        }
        if (parsedOrder.receiverCoords) {
          setToCoords(parsedOrder.receiverCoords);
        }
      } else {
        // Fallback default mock order
        const mockOrder: TrackingOrder = {
          orderId: 'CNMN-8892',
          senderName: 'Lê Hoàng Nam',
          senderPhone: '0912345678',
          senderAddress: '274 Thạch Lam, Phú Thạnh, Tân Phú, TP.HCM',
          senderCoords: { lat: 10.781878, lon: 106.632297 },
          receiverName: 'Nguyễn Minh Anh',
          receiverPhone: '0987654321',
          receiverAddress: '46 Lê Thánh Tôn, Bến Nghé, Quận 1, TP.HCM',
          receiverCoords: { lat: 10.778132, lon: 106.701886 },
          bookingDate: '2026-06-19',
          bookingTime: 'Sáng (07:00 - 11:00)',
          notes: '',
          vehicle: 'Xe tải 500kg',
          distance: 10.5,
          icon: 'truck-sm',
          prices: {
            totalCost: 503000
          }
        };
        setOrder(mockOrder);
      }
    }
  }, []);

  // Cancel countdown timer
  useEffect(() => {
    if (!order || isCancelled) return;

    const timestamp = order.bookingTimestamp;
    if (!timestamp) {
      setCancelSecondsLeft(0);
      return;
    }

    const updateCountdown = () => {
      const elapsed = Math.floor((Date.now() - timestamp) / 1000);
      const remaining = Math.max(0, CANCEL_WINDOW_SECONDS - elapsed);
      setCancelSecondsLeft(remaining);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [order, isCancelled]);

  const formatCountdown = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const handleCancelTrip = () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('active_tracking_order');
      localStorage.removeItem('completed_booking_order');
      localStorage.removeItem('shipping_order');
      localStorage.removeItem('shipping_search');
    }
    setIsCancelled(true);
    setTimeout(() => {
      router.push('/');
    }, 2500);
  };

  // Initialize and update map
  useEffect(() => {
    const L = (window as any).L;
    if (!L || typeof window === 'undefined') return;

    const mapElement = document.getElementById('tracking-map');
    if (!mapElement) return;

    if (!mapRef.current) {
      mapRef.current = L.map('tracking-map', {
        zoomControl: false,
        attributionControl: false
      }).setView([fromCoords.lat, fromCoords.lon], 13);

      // CartoDB Positron light style
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 20
      }).addTo(mapRef.current);

      L.control.zoom({ position: 'bottomright' }).addTo(mapRef.current);
    }

    // Clear old elements
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];
    if (polylineRef.current) {
      polylineRef.current.remove();
    }
    if (driverMarkerRef.current) {
      driverMarkerRef.current.remove();
    }

    const fromLatLng = [fromCoords.lat, fromCoords.lon];
    const toLatLng = [toCoords.lat, toCoords.lon];

    const fromIcon = L.divIcon({
      className: 'custom-track-from',
      html: `<div class="relative flex items-center justify-center">
               <div class="w-4.5 h-4.5 rounded-full bg-emerald-500 border-2 border-white shadow-md flex items-center justify-center text-[9px] text-white font-bold">A</div>
             </div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    const toIcon = L.divIcon({
      className: 'custom-track-to',
      html: `<div class="relative flex items-center justify-center">
               <div class="w-4.5 h-4.5 rounded-full bg-red-600 border-2 border-white shadow-md flex items-center justify-center text-[9px] text-white font-bold">B</div>
             </div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10]
    });

    const marker1 = L.marker(fromLatLng, { icon: fromIcon }).addTo(mapRef.current).bindPopup(`<b>Điểm đi:</b> ${order?.senderAddress || 'A'}`);
    const marker2 = L.marker(toLatLng, { icon: toIcon }).addTo(mapRef.current).bindPopup(`<b>Điểm đến:</b> ${order?.receiverAddress || 'B'}`);
    markersRef.current = [marker1, marker2];

    polylineRef.current = L.polyline([fromLatLng, toLatLng], {
      color: '#b91c1c',
      weight: 5,
      dashArray: '8, 8',
      lineCap: 'round'
    }).addTo(mapRef.current);

    const bounds = L.latLngBounds([fromLatLng, toLatLng]);
    mapRef.current.fitBounds(bounds, { padding: [60, 60] });

    // Animated Driver Truck marker setup
    const truckIcon = L.divIcon({
      className: 'custom-track-truck',
      html: `<div class="w-9 h-9 rounded-full bg-red-600 border-2 border-white shadow-lg flex items-center justify-center relative animate-pulse-ring text-white"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-truck"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg></div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18]
    });

    driverMarkerRef.current = L.marker(fromLatLng, { icon: truckIcon }).addTo(mapRef.current);

    // Dynamic driver location interpolation simulation
    let fraction = 0.15;
    const interval = setInterval(() => {
      fraction += 0.01;
      if (fraction > 0.95) {
        fraction = 0.05; // restart route loop
      }
      
      const currentLat = fromCoords.lat + (toCoords.lat - fromCoords.lat) * fraction;
      const currentLon = fromCoords.lon + (toCoords.lon - fromCoords.lon) * fraction;
      
      if (driverMarkerRef.current) {
        driverMarkerRef.current.setLatLng([currentLat, currentLon]);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [fromCoords, toCoords, order]);

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-20 text-center text-slate-400 font-semibold text-sm">
        Đang tải thông tin theo dõi lộ trình...
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: TRACKING DETAILS & TIMELINE */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* LIVE STATUS CARD */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Mã đơn hàng</p>
                <h2 className="text-lg font-bold text-slate-800 mt-0.5">#{order.orderId}</h2>
              </div>
              <span className="bg-red-50 text-red-600 border border-red-200/50 text-[10px] font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider flex items-center space-x-1.5 shrink-0">
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping"></span>
                <span className="font-extrabold">Đang vận chuyển</span>
              </span>
            </div>

            {/* PROGRESS BAR TIMELINE */}
            <div className="pt-2">
              <div className="flex items-center justify-between relative">
                <div className="absolute left-4 right-4 top-4 h-[2px] bg-slate-100 z-0"></div>
                <div 
                  className="absolute left-4 top-4 h-[2px] bg-red-600 z-0 transition-all duration-1000"
                  style={{ width: currentStep === 1 ? '0%' : currentStep === 2 ? '33%' : currentStep === 3 ? '66%' : '100%' }}
                ></div>

                {[
                  { step: 1, label: 'Xác nhận', text: 'Xác nhận' },
                  { step: 2, label: 'Đến nơi', text: 'Đến nơi' },
                  { step: 3, label: 'Vận chuyển', text: 'Di chuyển' },
                  { step: 4, label: 'Hoàn thành', text: 'Hoàn thành' }
                ].map((s) => {
                  const isCompleted = s.step < currentStep;
                  const isActive = s.step === currentStep;
                  return (
                    <div key={s.step} className="flex flex-col items-center z-10 relative">
                      <div 
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-500 border-2 ${
                          isCompleted ? 'bg-red-600 border-red-600 text-white' : 
                          isActive ? 'bg-white border-red-600 text-red-600 shadow-md ring-4 ring-red-100 animate-pulse' : 
                          'bg-white border-slate-200 text-slate-400'
                        }`}
                      >
                        {isCompleted ? <Check className="w-3.5 h-3.5" /> : s.step}
                      </div>
                      <span className={`text-[10px] font-bold mt-2.5 ${isActive ? 'text-red-600' : 'text-slate-400'}`}>
                        {s.text}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* CANCEL TRIP CARD */}
          {isCancelled ? (
            <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 shadow-sm text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <p className="font-extrabold text-emerald-800 text-sm">Đã hủy chuyến thành công!</p>
              <p className="text-xs text-emerald-600 font-medium">Đang chuyển hướng về trang chủ...</p>
            </div>
          ) : cancelSecondsLeft > 0 ? (
            <div className="bg-white rounded-2xl border border-amber-200/60 shadow-sm overflow-hidden">
              {/* Countdown progress bar */}
              <div className="h-1 bg-amber-100">
                <div 
                  className="h-full bg-gradient-to-r from-amber-400 to-red-500 transition-all duration-1000 ease-linear"
                  style={{ width: `${(cancelSecondsLeft / CANCEL_WINDOW_SECONDS) * 100}%` }}
                />
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center shadow-inner">
                      <Timer className="w-4.5 h-4.5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Thời gian hủy còn lại</p>
                      <p className="font-extrabold text-slate-800 text-lg tabular-nums mt-0.5">{formatCountdown(cancelSecondsLeft)}</p>
                    </div>
                  </div>
                  <span className="text-[9px] text-amber-600 bg-amber-50 border border-amber-200/50 px-2 py-1 rounded-md font-bold uppercase tracking-wider">Miễn phí</span>
                </div>

                {!showCancelConfirm ? (
                  <button
                    type="button"
                    onClick={() => setShowCancelConfirm(true)}
                    className="w-full bg-white border-2 border-red-200 text-red-600 font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-red-50 hover:border-red-300 transition-all flex items-center justify-center space-x-2"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Hủy chuyến này</span>
                  </button>
                ) : (
                  <div className="space-y-2.5">
                    <p className="text-xs text-slate-500 font-semibold text-center">Bạn có chắc chắn muốn hủy chuyến?</p>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setShowCancelConfirm(false)}
                        className="bg-slate-50 border border-slate-200 text-slate-600 font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider hover:bg-slate-100 transition-all"
                      >
                        Giữ lại
                      </button>
                      <button
                        type="button"
                        onClick={handleCancelTrip}
                        className="bg-gradient-to-r from-red-600 to-red-800 text-white font-bold py-2.5 rounded-xl text-xs uppercase tracking-wider hover:from-red-700 hover:to-red-900 transition-all shadow-md shadow-red-700/10"
                      >
                        Xác nhận hủy
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-center">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Thời gian hủy miễn phí đã hết</p>
              <p className="text-xs text-slate-500 font-medium mt-1">Liên hệ hotline <a href="tel:0937666323" className="text-red-600 font-bold">0937.666.323</a> nếu cần hỗ trợ.</p>
            </div>
          )}

          {/* DRIVER INFO CARD */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <User className="w-7 h-7 text-slate-400" />
              <div className="min-w-0">
                <p className="font-extrabold text-slate-800 text-sm truncate">{driver.name}</p>
                <div className="flex flex-wrap items-center gap-2 mt-1">
                  <span className="bg-slate-50 text-slate-500 font-mono text-[9px] px-1.5 py-0.5 rounded border font-bold">
                    {driver.licensePlate}
                  </span>
                  <span className="text-amber-500 font-extrabold text-[10px] flex items-center space-x-1"><Star className="w-3 h-3 fill-amber-500" /> <span>{driver.rating}</span></span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 shrink-0">
              <a 
                href={`tel:${driver.phone}`} 
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-red-600 hover:bg-slate-50 transition shadow-sm"
                title="Gọi tài xế"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button 
                type="button" 
                onClick={() => alert('Đang kết nối tin nhắn trực tiếp đến tài xế...')}
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-indigo-600 hover:bg-slate-50 transition shadow-sm"
                title="Nhắn tin"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ROUTE SPECIFICS TIMELINE */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider border-b border-slate-100 pb-3">Chi tiết hành trình</h3>
            
            <div className="relative pl-6 border-l border-dashed border-slate-200 space-y-6 text-xs font-semibold text-slate-600">
              {/* Departure */}
              <div className="relative">
                <div className="absolute -left-[30px] top-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white shadow"></div>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Điểm xuất phát</span>
                <p className="font-bold text-slate-700 mt-1 leading-snug">{order.senderAddress}</p>
              </div>

              {/* Current status */}
              <div className="relative bg-red-50/10 p-3.5 rounded-xl border border-red-100/50">
                <div className="absolute -left-[30px] top-[15px] w-2.5 h-2.5 bg-red-600 rounded-full border border-white shadow animate-ping"></div>
                <div className="absolute -left-[30px] top-[15px] w-2.5 h-2.5 bg-red-600 rounded-full border border-white shadow"></div>
                <span className="text-[9px] text-red-600 font-bold uppercase tracking-wider block">Trạng thái vận chuyển</span>
                <p className="font-extrabold text-slate-800 mt-1.5 leading-snug">Xe tải đang di chuyển theo lộ trình tối ưu</p>
                <p className="text-[10px] text-red-600 font-bold mt-1">Dự kiến giao hàng trong: ~25 phút</p>
              </div>

              {/* Destination */}
              <div className="relative">
                <div className="absolute -left-[30px] top-0.5 w-2.5 h-2.5 bg-red-600 rounded-full border border-white shadow"></div>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Điểm giao hàng</span>
                <p className="font-bold text-slate-700 mt-1 leading-snug">{order.receiverAddress}</p>
              </div>
            </div>

            <hr className="border-slate-100" />

            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-500">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block mb-1">Phương tiện:</span>
                <span className="font-bold text-slate-800">{order.vehicle}</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block mb-1">Loại dịch vụ:</span>
                <span className="font-bold text-slate-800">Chuyển nhà trọn gói</span>
              </div>
            </div>

            {/* Emergency Support Button */}
            <a 
              href="tel:0937666323"
              className="w-full bg-gradient-to-r from-red-700 to-red-900 text-white font-extrabold py-3 rounded-xl text-center block hover:from-red-800 hover:to-red-950 transition-all uppercase shadow text-xs tracking-wider flex items-center justify-center space-x-2"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Hỗ trợ khẩn cấp</span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: MAP */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Định vị trực tuyến tài xế</h3>
              <span className="text-xs text-slate-400 font-semibold flex items-center space-x-1">
                <Info className="w-3.5 h-3.5" />
                <span>Bản đồ cập nhật thời gian thực</span>
              </span>
            </div>

            {/* Map wrapper */}
            <div className="h-[520px] bg-slate-100 rounded-xl border border-slate-200/60 overflow-hidden relative shadow-inner">
              <div id="tracking-map" className="w-full h-full z-10" />

              {/* FLOATING WEATHER & TRAFFIC WIDGET */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-slate-100 text-xs w-48 space-y-2 z-20">
                <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                  <h4 className="font-bold text-slate-800 uppercase tracking-wide text-[9px]">Thời tiết & Giao thông</h4>
                  <Sun className="w-4 h-4 text-amber-500 animate-spin-slow" />
                </div>
                <div className="space-y-1 text-slate-500 font-semibold">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    <span>Đường đi thông thoáng</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <Thermometer className="w-3 h-3 text-red-500" />
                    <span>32°C - Nắng ráo</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
