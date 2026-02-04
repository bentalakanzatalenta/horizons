
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const FinancialSummaryCards = ({ data }) => {
  const cards = Object.values(data);

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl border border-orange-50 p-8 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <Icon className="w-6 h-6" />
              </div>
              <div className={`flex items-center text-sm font-medium px-3 py-1 rounded-full ${card.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {card.isPositive ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
                {card.trend}
              </div>
            </div>
            
            <h3 className="text-gray-500 font-medium text-sm uppercase tracking-wider mb-2">{card.label}</h3>
            <p className="text-3xl font-bold text-gray-900">{card.amount}</p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default FinancialSummaryCards;
