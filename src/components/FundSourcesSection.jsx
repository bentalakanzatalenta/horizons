
import React from 'react';
import { motion } from 'framer-motion';

const FundSourcesSection = ({ sources }) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {sources.map((source, index) => {
        const Icon = source.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl border-t-4 border-orange-500 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center text-orange-600">
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold text-orange-600">{source.percentage}</span>
            </div>
            
            <h4 className="text-lg font-bold text-gray-900 mb-2">{source.title}</h4>
            <p className="text-sm text-gray-600 leading-relaxed">{source.description}</p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default FundSourcesSection;
