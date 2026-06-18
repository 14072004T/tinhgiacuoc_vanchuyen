'use client';
import React, { useState, useEffect, Suspense, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { MapPin, Clock, Navigation, CheckCircle2, ChevronRight, Info, HelpCircle } from 'lucide-react';
import AddressAutocomplete from '../components/AddressAutocomplete';
import { VehicleIcon, getVehicleIconType } from '../components/VehicleIcon';

const VEHICLE_PRICING = [
  { 
    id: "xe-may",
    type: "Xe máy", 
    description: "Tối đa 30kg | Giao nhận hàng siêu tốc",
    basePrice: 15000, 
    baseKm: 2, 
    kmPrice: 5000,
    dimensions: "Phù hợp thùng hàng nhỏ gọn",
    waitingFee: "15.000đ/giờ",
    icon: "bike" as const
  },
  { 
    id: "xe-tai-500kg",
    type: "Xe tải 500kg", 
    description: "Xe tải nhỏ, linh hoạt hẻm nhỏ TP.HCM", 
    basePrice: 150000, 
    baseKm: 4, 
    kmPrice: 12000,
    dimensions: "Thùng xe: 2m x 1.3m x 1.3m",
    waitingFee: "60.000đ/giờ",
    icon: "truck-sm" as const
  },
  { 
    id: "xe-tai-1000kg",
    type: "Xe tải 1000kg", 
    description: "Tải trọng vừa, phù hợp căn hộ 1-2 phòng ngủ", 
    basePrice: 200000, 
    baseKm: 4, 
    kmPrice: 15000,
    dimensions: "Thùng xe: 3m x 1.6m x 1.6m",
    waitingFee: "80.000đ/giờ",
    icon: "truck-md" as const
  },
  { 
    id: "xe-tai-2000kg",
    type: "Xe tải 2000kg", 
    description: "Xe tải lớn vận chuyển nhà phố, kho xưởng", 
    basePrice: 300000, 
    baseKm: 4, 
    kmPrice: 20000,
    dimensions: "Thùng xe: 4.3m x 1.8m x 1.8m",
    waitingFee: "120.000đ/giờ",
    icon: "truck-lg" as const
  }
];

function TinhGiaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Read query parameters with fallbacks
  const rawFrom = searchParams.get('from') || '274 Thạch Lam, Tân Phú, TP.HCM';
  const rawTo = searchParams.get('to') || '46 Lê Thánh Tôn, Quận 1, TP.HCM';
  const rawVehicle = searchParams.get('vehicle') || 'Xe tải 500kg';
  const rawDistance = parseFloat(searchParams.get('distance') || '10.5');

  const [fromAddress, setFromAddress] = useState(rawFrom);
  const [toAddress, setToAddress] = useState(rawTo);
  const [fromCoords, setFromCoords] = useState<{lat: number; lon: number} | null>({ lat: 10.781878, lon: 106.632297 });
  const [toCoords, setToCoords] = useState<{lat: number; lon: number} | null>({ lat: 10.778132, lon: 106.701886 });
  const [distance, setDistance] = useState(rawDistance);
  const [selectedVehicle, setSelectedVehicle] = useState(rawVehicle);

  const mapRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const polylineRef = useRef<any>(null);

  // Sync state if query parameters or localStorage change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedSearch = localStorage.getItem('shipping_search');
      if (savedSearch) {
        const search = JSON.parse(savedSearch);
        setFromAddress(search.departure || rawFrom);
        setToAddress(search.destination || rawTo);
        setFromCoords(search.departureCoords || { lat: 10.781878, lon: 106.632297 });
        setToCoords(search.destinationCoords || { lat: 10.778132, lon: 106.701886 });
        setDistance(search.distance || rawDistance);
        setSelectedVehicle(search.vehicle || rawVehicle);
      }
    }
  }, [searchParams]);

  // Leaflet Map Initialization & Markers setup
  useEffect(() => {
    const L = (window as any).L;
    if (!L || typeof window === 'undefined') return;

    const mapElement = document.getElementById('map-container');
    if (!mapElement) return;

    // Initialize map if not already done
    if (!mapRef.current) {
      mapRef.current = L.map('map-container', {
        zoomControl: false,
        attributionControl: false
      }).setView([10.781878, 106.632297], 13);

      // Elegant grey map tiles (CartoDB Positron) for a premium Uber/Grab style
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 20
      }).addTo(mapRef.current);

      // Add Zoom control at top right
      L.control.zoom({ position: 'topright' }).addTo(mapRef.current);
    }

    // Clear old markers/lines
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];
    if (polylineRef.current) {
      polylineRef.current.remove();
    }

    // Plot markers and route line
    if (fromCoords && toCoords) {
      const fromLatLng = [fromCoords.lat, fromCoords.lon];
      const toLatLng = [toCoords.lat, toCoords.lon];

      const fromIcon = L.divIcon({
        className: 'custom-marker-from',
        html: `<div class="relative flex items-center justify-center">
                 <div class="absolute w-6 h-6 rounded-full bg-emerald-500/30 animate-ping"></div>
                 <div class="w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-md relative z-10"></div>
               </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const toIcon = L.divIcon({
        className: 'custom-marker-to',
        html: `<div class="relative flex items-center justify-center">
                 <div class="absolute w-6 h-6 rounded-full bg-red-500/30 animate-pulse"></div>
                 <div class="w-4 h-4 rounded-full bg-red-600 border-2 border-white shadow-md relative z-10"></div>
               </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const marker1 = L.marker(fromLatLng, { icon: fromIcon }).addTo(mapRef.current).bindPopup(`<b>Điểm đi:</b> ${fromAddress}`);
      const marker2 = L.marker(toLatLng, { icon: toIcon }).addTo(mapRef.current).bindPopup(`<b>Điểm đến:</b> ${toAddress}`);
      markersRef.current = [marker1, marker2];

      polylineRef.current = L.polyline([fromLatLng, toLatLng], {
        color: '#b91c1c',
        weight: 4,
        dashArray: '8, 8',
        lineCap: 'round'
      }).addTo(mapRef.current);

      const bounds = L.latLngBounds([fromLatLng, toLatLng]);
      mapRef.current.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [fromCoords, toCoords, fromAddress, toAddress]);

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

  const handleUpdateFrom = (address: string, lat: number, lon: number) => {
    setFromAddress(address);
    setFromCoords({ lat, lon });
    if (toCoords) {
      const d = getHaversineDistance(lat, lon, toCoords.lat, toCoords.lon);
      setDistance(d);
      saveSearchData(address, toAddress, { lat, lon }, toCoords, d, selectedVehicle);
    }
  };

  const handleUpdateTo = (address: string, lat: number, lon: number) => {
    setToAddress(address);
    setToCoords({ lat, lon });
    if (fromCoords) {
      const d = getHaversineDistance(fromCoords.lat, fromCoords.lon, lat, lon);
      setDistance(d);
      saveSearchData(fromAddress, address, fromCoords, { lat, lon }, d, selectedVehicle);
    }
  };

  const saveSearchData = (from: string, to: string, fCoords: any, tCoords: any, dist: number, veh: string) => {
    if (typeof window !== 'undefined') {
      const searchData = {
        departure: from,
        destination: to,
        departureCoords: fCoords,
        destinationCoords: tCoords,
        vehicle: veh,
        distance: dist
      };
      localStorage.setItem('shipping_search', JSON.stringify(searchData));
      localStorage.removeItem('shipping_order');
    }
  };

  // Calculate pricing for a vehicle
  const getVehiclePrice = (v: typeof VEHICLE_PRICING[0]) => {
    if (distance <= v.baseKm) {
      return v.basePrice;
    }
    return v.basePrice + Math.round((distance - v.baseKm) * v.kmPrice);
  };

  const currentVehicleObj = VEHICLE_PRICING.find(v => v.type === selectedVehicle) || VEHICLE_PRICING[1];
  const transportPrice = getVehiclePrice(currentVehicleObj);
  const porterPrice = selectedVehicle === 'Xe máy' ? 30000 : 100000;
  const discountPrice = 25000;
  const totalPrice = transportPrice + porterPrice - discountPrice;

  // Handle Order Confirmation & Save state to localStorage
  const handleConfirm = () => {
    if (typeof window !== 'undefined') {
      const orderData = {
        departure: fromAddress,
        destination: toAddress,
        departureCoords: fromCoords,
        destinationCoords: toCoords,
        vehicle: selectedVehicle,
        distance: distance,
        basePrice: transportPrice,
        porterPrice: porterPrice,
        discountPrice: discountPrice,
        totalPrice: totalPrice,
        icon: currentVehicleObj.icon
      };
      localStorage.setItem('shipping_order', JSON.stringify(orderData));
      localStorage.setItem('shipping_search', JSON.stringify({
        departure: fromAddress,
        destination: toAddress,
        departureCoords: fromCoords,
        destinationCoords: toCoords,
        vehicle: selectedVehicle,
        distance: distance
      }));
    }
    router.push('/dat-lich');
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl space-y-8">
      {/* 1. TOP STATS BAR */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div className="flex items-center space-x-3.5">
          <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-red-600 shadow-inner">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Tổng quãng đường</p>
            <p className="font-extrabold text-lg text-slate-800 mt-0.5">{distance} km</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shadow-inner">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Thời gian dự kiến</p>
            <p className="font-extrabold text-lg text-slate-800 mt-0.5">{Math.round(distance * 2.5 + 5)} phút</p>
          </div>
        </div>

        <div className="flex items-center space-x-3.5">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-inner">
            <Navigation className="w-5 h-5" />
          </div>
          <div>
            <p className="text-slate-400 text-xs uppercase font-bold tracking-wider">Lộ trình tối ưu</p>
            <p className="font-extrabold text-sm text-slate-800 mt-1">Hành trình ngắn & thông thoáng nhất</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: VEHICLES & ROUTE MAP */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* REAL LEAFLET MAP VISUALIZATION */}
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Bản đồ lộ trình thực tế</h3>
              <span className="text-xs text-slate-400 font-semibold flex items-center space-x-1">
                <Info className="w-3.5 h-3.5" />
                <span>Bản đồ thực tế hiển thị vị trí đi & đến</span>
              </span>
            </div>
            
            {/* Map Container */}
            <div className="h-[380px] bg-slate-100 rounded-xl border border-slate-200/60 overflow-hidden relative shadow-inner">
              <div id="map-container" className="w-full h-full z-10" />
            </div>

            {/* Quick address modifier inside map card */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <AddressAutocomplete
                value={fromAddress}
                onChange={setFromAddress}
                placeholder="Thay đổi điểm đi..."
                label="Địa điểm đi"
                onSelect={handleUpdateFrom}
              />
              <AddressAutocomplete
                value={toAddress}
                onChange={setToAddress}
                placeholder="Thay đổi điểm đến..."
                label="Địa điểm đến"
                onSelect={handleUpdateTo}
              />
            </div>
          </div>

          {/* VEHICLE LIST */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2">Chọn Loại Xe Phù Hợp</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {VEHICLE_PRICING.map((vehicleItem, idx) => {
                const isActive = selectedVehicle === vehicleItem.type;
                const calculatedPrice = getVehiclePrice(vehicleItem);
                return (
                  <div 
                    key={idx} 
                    onClick={() => {
                      setSelectedVehicle(vehicleItem.type);
                      saveSearchData(fromAddress, toAddress, fromCoords, toCoords, distance, vehicleItem.type);
                    }}
                    className={`bg-white p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between space-y-5 shadow-sm hover:shadow-md ${isActive ? 'border-red-600 ring-4 ring-red-600/5' : 'border-slate-100 hover:border-slate-200'}`}
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-3">
                          <span className="p-2 bg-slate-50 rounded-xl shadow-inner border border-slate-100 text-red-600"><VehicleIcon type={vehicleItem.icon} className="w-6 h-6" /></span>
                          <div>
                            <h3 className="font-bold text-slate-800 text-base leading-tight">{vehicleItem.type}</h3>
                            <span className="text-[10px] text-slate-400 font-bold uppercase mt-1 block">{vehicleItem.waitingFee} chờ</span>
                          </div>
                        </div>
                        <span className="text-red-600 font-extrabold text-lg">{(calculatedPrice).toLocaleString('vi-VN')}đ</span>
                      </div>
                      <p className="text-xs text-slate-500 font-semibold mt-3.5 leading-relaxed">{vehicleItem.description}</p>
                      <p className="text-[10px] text-slate-400 mt-2 font-mono bg-slate-50 px-2 py-1.5 rounded-lg border border-slate-200/50 w-fit">{vehicleItem.dimensions}</p>
                      
                      <div className="text-[10px] text-slate-400 mt-4 pt-3 border-t border-slate-50 flex justify-between font-medium">
                        <span>Giá mở cước ({vehicleItem.baseKm}km):</span>
                        <span className="font-semibold text-slate-700">{vehicleItem.basePrice.toLocaleString('vi-VN')}đ</span>
                      </div>
                      <div className="text-[10px] text-slate-400 pt-1 flex justify-between font-medium">
                        <span>Giá cước kế tiếp:</span>
                        <span className="font-semibold text-slate-700">{vehicleItem.kmPrice.toLocaleString('vi-VN')}đ/km</span>
                      </div>
                    </div>
                    
                    <button 
                      type="button" 
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedVehicle(vehicleItem.type);
                        saveSearchData(fromAddress, toAddress, fromCoords, toCoords, distance, vehicleItem.type);
                        handleConfirm();
                      }}
                      className={`w-full font-bold py-2.5 rounded-xl text-xs transition-all uppercase tracking-wider ${isActive ? 'bg-gradient-to-r from-red-600 to-red-800 text-white hover:from-red-700 hover:to-red-900 shadow-md shadow-red-700/10' : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/50'}`}
                    >
                      Đặt Xe Ngay
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DETAILED PRICE TABLE */}
          <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
              <CheckCircle2 className="w-5 h-5 text-red-600" />
              <h3 className="font-bold text-slate-800 text-base">Bảng Giá Chi Tiết Theo Loại Xe</h3>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-100">
              <table className="w-full text-xs text-left text-slate-500">
                <thead className="text-[10px] text-slate-400 uppercase bg-slate-50/80 font-bold border-b border-slate-100">
                  <tr>
                    <th scope="col" className="px-5 py-3.5">Loại Xe</th>
                    <th scope="col" className="px-5 py-3.5">Kích Thước Thùng</th>
                    <th scope="col" className="px-5 py-3.5">Giá Mở Cửa</th>
                    <th scope="col" className="px-5 py-3.5">Km Tiếp Theo</th>
                    <th scope="col" className="px-5 py-3.5">Thời Gian Chờ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-600 font-medium">
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-slate-800">Xe Tải 500kg</td>
                    <td className="px-5 py-3.5 font-mono text-slate-400">2m x 1.3m x 1.3m</td>
                    <td className="px-5 py-3.5 text-slate-700">150.000đ (4km)</td>
                    <td className="px-5 py-3.5 text-slate-700">12.000đ/km</td>
                    <td className="px-5 py-3.5 text-slate-700">60.000đ/giờ</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-slate-800">Xe Tải 750kg</td>
                    <td className="px-5 py-3.5 font-mono text-slate-400">2.5m x 1.5m x 1.5m</td>
                    <td className="px-5 py-3.5 text-slate-700">180.000đ (4km)</td>
                    <td className="px-5 py-3.5 text-slate-700">13.500đ/km</td>
                    <td className="px-5 py-3.5 text-slate-700">70.000đ/giờ</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-slate-800">Xe Tải 1000kg</td>
                    <td className="px-5 py-3.5 font-mono text-slate-400">3m x 1.6m x 1.6m</td>
                    <td className="px-5 py-3.5 text-slate-700">200.000đ (4km)</td>
                    <td className="px-5 py-3.5 text-slate-700">15.000đ/km</td>
                    <td className="px-5 py-3.5 text-slate-700">80.000đ/giờ</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-slate-800">Xe Tải 1500kg</td>
                    <td className="px-5 py-3.5 font-mono text-slate-400">3.5m x 1.7m x 1.7m</td>
                    <td className="px-5 py-3.5 text-slate-700">250.000đ (4km)</td>
                    <td className="px-5 py-3.5 text-slate-700">18.000đ/km</td>
                    <td className="px-5 py-3.5 text-slate-700">100.000đ/giờ</td>
                  </tr>
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5 font-bold text-slate-800">Xe Tải 2000kg</td>
                    <td className="px-5 py-3.5 font-mono text-slate-400">4.3m x 1.8m x 1.8m</td>
                    <td className="px-5 py-3.5 text-slate-700">300.000đ (4km)</td>
                    <td className="px-5 py-3.5 text-slate-700">20.000đ/km</td>
                    <td className="px-5 py-3.5 text-slate-700">120.000đ/giờ</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: ORDER SUMMARY */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-5 h-fit sticky top-24">
            <h3 className="font-bold text-slate-800 text-base border-b border-slate-100 pb-3">Tóm tắt đơn hàng</h3>
            <div className="text-xs space-y-3.5 text-slate-500 font-medium">
              <div className="flex justify-between">
                <span>Dịch vụ:</span>
                <span className="font-bold text-slate-800">Chuyển nhà trọn gói</span>
              </div>
              <div className="flex justify-between">
                <span>Loại xe vận chuyển:</span>
                <span className="font-bold text-slate-800 flex items-center space-x-2">
                  <span className="text-red-600"><VehicleIcon type={currentVehicleObj.icon} className="w-4 h-4" /></span>
                  <span>{selectedVehicle}</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span>Quãng đường ước tính:</span>
                <span className="font-bold text-slate-800">{distance} km</span>
              </div>
              <hr className="border-slate-100" />
              <div className="flex justify-between">
                <span>Cước xe vận chuyển:</span>
                <span className="font-bold text-slate-800">{transportPrice.toLocaleString('vi-VN')}đ</span>
              </div>
              <div className="flex justify-between">
                <span>Phí bốc xếp hàng (Ước tính):</span>
                <span className="font-bold text-slate-800">{porterPrice.toLocaleString('vi-VN')}đ</span>
              </div>
              <div className="flex justify-between text-emerald-600">
                <span>Khuyến mãi (GIAMGIA2026):</span>
                <span className="font-semibold">-{discountPrice.toLocaleString('vi-VN')}đ</span>
              </div>
              <hr className="border-slate-100" />
              <div className="flex justify-between items-center pt-2">
                <div>
                  <span className="font-extrabold text-slate-800 text-sm">Tổng cộng:</span>
                  <p className="text-[9px] text-slate-400 font-bold mt-0.5">Cam kết không phát sinh phụ phí</p>
                </div>
                <span className="font-extrabold text-red-600 text-xl">{(totalPrice).toLocaleString('vi-VN')}đ</span>
              </div>
            </div>
            
            <button 
              type="button" 
              onClick={handleConfirm}
              className="w-full bg-gradient-to-r from-red-600 to-red-800 text-white font-extrabold py-3.5 rounded-xl text-center block hover:from-red-700 hover:to-red-900 transition-all shadow-md shadow-red-700/10 uppercase tracking-wider text-xs"
            >
              Xác Nhận Đặt Xe
            </button>
            
            <div className="pt-2 text-center text-[10px] text-slate-400 space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-100 font-medium">
              <p className="flex items-center justify-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Bảo hiểm tài sản đền bù 100%</span>
              </p>
              <p className="flex items-center justify-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>Hỗ trợ định vị tài xế 24/7</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TinhGia() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 py-20 text-center text-slate-400 font-semibold text-sm">
        Đang tải dữ liệu tính giá cước...
      </div>
    }>
      <TinhGiaContent />
    </Suspense>
  );
}