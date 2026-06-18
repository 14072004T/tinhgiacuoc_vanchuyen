'use client';
import React from 'react';
import { useRouter } from 'next/navigation';

export default function TinhGia() {
  const router = useRouter();

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* KẾT QUẢ TÍNH TOÁN */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">📍</span>
          <div>
            <p className="text-gray-400 text-xs uppercase font-semibold">Tổng quãng đường</p>
            <p className="font-bold text-lg text-gray-800">12.5 km</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-2xl">⏱️</span>
          <div>
            <p className="text-gray-400 text-xs uppercase font-semibold">Thời gian dự kiến</p>
            <p className="font-bold text-lg text-gray-800">35 phút</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-2xl">🛣️</span>
          <div>
            <p className="text-gray-400 text-xs uppercase font-semibold">Lộ trình tối ưu</p>
            <p className="font-bold text-lg text-gray-800">Qua Võ Văn Kiệt</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* DANH SÁCH XE PHÙ HỢP */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xl font-bold text-gray-800 border-b pb-2">Chọn Loại Xe Phù Hợp</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { type: "Xe máy", weight: "Tối đa 30kg | Giao hàng nhanh", startPrice: "15.000đ", nextPrice: "5.000đ", total: "45.000đ", active: false },
              { type: "Xe tải 500kg", weight: "Lọt lòng: 2m x 1.3m x 1.3m", startPrice: "150.000đ", nextPrice: "12.000đ", total: "250.000đ", active: true },
              { type: "Xe tải 1000kg", weight: "Lọt lòng: 3m x 1.6m x 1.6m", startPrice: "200.000đ", nextPrice: "15.000đ", total: "380.000đ", active: false },
              { type: "Xe tải 2000kg", weight: "Lọt lòng: 4.3m x 1.8m x 1.8m", startPrice: "300.000đ", nextPrice: "20.000đ", total: "550.000đ", active: false },
            ].map((vehicle, idx) => (
              <div key={idx} className={`bg-white p-5 rounded-lg border-2 transition flex flex-col justify-between space-y-4 ${vehicle.active ? 'border-red-700 shadow-md' : 'border-gray-200'}`}>
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-800">{vehicle.type}</h3>
                    <span className="text-red-700 font-extrabold text-base">{vehicle.total}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">{vehicle.weight}</p>
                  <p className="text-[11px] text-gray-500 mt-2">Giá mở cửa: {vehicle.startPrice} | Km tiếp theo: {vehicle.nextPrice}</p>
                </div>
                <button type="button" onClick={() => router.push('/dat-lich')} className="w-full bg-orange-700 text-white font-bold py-2 rounded text-sm hover:bg-orange-800 transition">
                  Đặt Xe Ngay
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* TÓM TẮT ĐƠN HÀNG */}
        <div className="lg:col-span-4 bg-white p-6 rounded-lg border shadow-sm h-fit space-y-4">
          <h3 className="font-bold text-gray-800 text-lg border-b pb-2">Tóm tắt đơn hàng</h3>
          <div className="text-sm space-y-2 text-gray-600">
            <div className="flex justify-between"><span>Dịch vụ:</span><span className="font-medium text-gray-800">Chuyển nhà trọn gói</span></div>
            <div className="flex justify-between"><span>Loại xe:</span><span className="font-medium text-gray-800">Xe tải 500kg</span></div>
            <div className="flex justify-between"><span>Quãng đường:</span><span className="font-medium text-gray-800">12.5 km</span></div>
            <hr />
            <div className="flex justify-between"><span>Cước vận chuyển:</span><span>250.000đ</span></div>
            <div className="flex justify-between"><span>Phí bốc xếp (Ước tính):</span><span>100.000đ</span></div>
            <div className="flex justify-between text-green-600"><span>Khuyến mãi:</span><span>-25.000đ</span></div>
            <hr />
            <div className="flex justify-between items-center pt-2">
              <span className="font-bold text-gray-800 text-base">Tổng cộng:</span>
              <span className="font-extrabold text-red-700 text-xl">325.000đ</span>
            </div>
          </div>
          <button type="button" onClick={() => router.push('/dat-lich')} className="w-full bg-red-700 text-white font-bold py-3 rounded text-center block hover:bg-red-800 transition shadow">
            XÁC NHẬN ĐẶT XE
          </button>
        </div>
      </div>
    </div>
  );
}