'use client';
import { useState } from 'react';

export default function DatLich() {
  const [extraServices, setExtraServices] = useState({ bocXep: true, carton: false, mangPE: false });

  const totalCost = 450000 + (extraServices.bocXep ? 300000 : 0) + (extraServices.carton ? 150000 : 0) + (extraServices.mangPE ? 80000 : 0);

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* FORM DIỀN THÔNG TIN */}
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white p-6 rounded-lg border shadow-sm space-y-6">
          <h2 className="text-xl font-bold text-gray-800 border-b pb-2">📋 Thông Tin Vận Chuyển</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Người gửi */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-red-700 uppercase tracking-wider">📍 ĐIỂM ĐI (NGƯỜI GỬI)</h4>
              <input type="text" placeholder="Họ và tên người gửi" className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:border-red-700" />
              <input type="text" placeholder="Số điện thoại" className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:border-red-700" />
              <input type="text" placeholder="Địa chỉ chi tiết (Số nhà, tên đường...)" className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:border-red-700" />
            </div>
            {/* Người nhận */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-orange-700 uppercase tracking-wider">📍 ĐIỂM ĐẾN (NGƯỜI NHẬN)</h4>
              <input type="text" placeholder="Họ và tên người nhận" className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:border-red-700" />
              <input type="text" placeholder="Số điện thoại" className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:border-red-700" />
              <input type="text" placeholder="Địa chỉ chi tiết nơi đến" className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:border-red-700" />
            </div>
          </div>
        </div>

        {/* DỊCH VỤ ĐI KÈM */}
        <div className="space-y-3">
          <h3 className="font-bold text-gray-800 text-lg">➕ Dịch Vụ Đi Kèm</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div 
              onClick={() => setExtraServices({...extraServices, bocXep: !extraServices.bocXep})}
              className={`p-4 rounded-lg border-2 cursor-pointer transition text-center ${extraServices.bocXep ? 'border-red-700 bg-red-50/40' : 'border-gray-200 bg-white'}`}
            >
              <p className="font-bold text-sm">Bốc xếp</p>
              <p className="text-xs text-gray-500 mt-1">Nhân viên hỗ trợ bê vác đồ tận nơi</p>
              <p className="text-red-700 font-bold text-sm mt-2">+ 300.000đ</p>
            </div>

            <div 
              onClick={() => setExtraServices({...extraServices, carton: !extraServices.carton})}
              className={`p-4 rounded-lg border-2 cursor-pointer transition text-center ${extraServices.carton ? 'border-red-700 bg-red-50/40' : 'border-gray-200 bg-white'}`}
            >
              <p className="font-bold text-sm">Thùng Carton</p>
              <p className="text-xs text-gray-500 mt-1">Cung cấp bộ 10 thùng tiêu chuẩn</p>
              <p className="text-red-700 font-bold text-sm mt-2">+ 150.000đ</p>
            </div>

            <div 
              onClick={() => setExtraServices({...extraServices, mangPE: !extraServices.mangPE})}
              className={`p-4 rounded-lg border-2 cursor-pointer transition text-center ${extraServices.mangPE ? 'border-red-700 bg-red-50/40' : 'border-gray-200 bg-white'}`}
            >
              <p className="font-bold text-sm">Màng PE</p>
              <p className="text-xs text-gray-500 mt-1">Bọc màng co bảo vệ nội thất chống trầy</p>
              <p className="text-red-700 font-bold text-sm mt-2">+ 80.000đ</p>
            </div>
          </div>
        </div>
      </div>

      {/* THÀNH TIỀN & XÁC NHẬN */}
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-white p-6 rounded-lg border shadow-sm space-y-4">
          <h3 className="font-bold text-gray-800 text-base border-b pb-2">Chi phí dự kiến</h3>
          <div className="text-sm space-y-2 text-gray-600">
            <div className="flex justify-between"><span>Cước vận chuyển (8.5km):</span><span>450.000đ</span></div>
            {extraServices.bocXep && <div className="flex justify-between"><span>Dịch vụ bốc xếp:</span><span>300.000đ</span></div>}
            {extraServices.carton && <div className="flex justify-between"><span>Thùng Carton:</span><span>150.000đ</span></div>}
            {extraServices.mangPE && <div className="flex justify-between"><span>Màng PE:</span><span>80.000đ</span></div>}
            <hr />
            <div className="flex justify-between items-end pt-2">
              <div>
                <p className="font-bold text-gray-800">Tổng cộng</p>
                <p className="text-[10px] text-gray-400 font-medium">Chưa bao gồm thuế VAT</p>
              </div>
              <span className="font-extrabold text-red-700 text-2xl">{totalCost.toLocaleString('vi-VN')}đ</span>
            </div>
          </div>
          <button onClick={() => alert('Đặt dịch vụ thành công! Hệ thống sẽ liên hệ bạn sớm nhất.')} className="w-full bg-red-700 text-white font-bold py-3 rounded text-center block hover:bg-red-800 transition uppercase shadow text-sm">
            ⚙️ XÁC NHẬN ĐẶT DỊCH VỤ
          </button>
        </div>
      </div>
    </div>
  );
}