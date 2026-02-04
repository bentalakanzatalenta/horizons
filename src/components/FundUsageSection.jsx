
import React from 'react';
import { motion } from 'framer-motion';

const FundUsageSection = ({ usageData }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Desktop View */}
      <div className="hidden md:block">
        <div className="grid grid-cols-12 bg-gray-50 p-4 border-b border-gray-200 font-semibold text-gray-700 text-sm uppercase tracking-wider">
          <div className="col-span-5">Kategori Pengeluaran</div>
          <div className="col-span-3 text-right">Jumlah (IDR)</div>
          <div className="col-span-2 text-right">Persentase</div>
          <div className="col-span-2 pl-4">Indikator</div>
        </div>
        
        {usageData.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="grid grid-cols-12 p-5 border-b border-gray-100 items-center hover:bg-orange-50/30 transition-colors"
          >
            <div className="col-span-5">
              <p className="font-bold text-gray-900">{item.category}</p>
              <p className="text-xs text-gray-500 mt-1">{item.details}</p>
            </div>
            <div className="col-span-3 text-right font-medium text-gray-700">
              {item.amount}
            </div>
            <div className="col-span-2 text-right font-bold text-orange-600">
              {item.percentage}%
            </div>
            <div className="col-span-2 pl-4">
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className={`h-2.5 rounded-full ${item.color}`} 
                  style={{ width: `${item.percentage}%` }}
                ></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile View */}
      <div className="md:hidden space-y-4 p-4">
        {usageData.map((item, index) => (
          <div key={index} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-bold text-gray-900">{item.category}</h4>
                <p className="text-xs text-gray-500">{item.details}</p>
              </div>
              <span className="bg-white px-2 py-1 rounded-md text-sm font-bold shadow-sm border border-gray-100">
                {item.percentage}%
              </span>
            </div>
            
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm text-gray-600">Total:</span>
              <span className="font-bold text-gray-900">{item.amount}</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${item.color}`} 
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FundUsageSection;
