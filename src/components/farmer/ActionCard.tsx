import React from 'react';
import { ArrowRight, AlertOctagon, Warehouse, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ActionCardsProps {
  language: 'hi' | 'en';
}

export const ActionCards: React.FC<ActionCardsProps> = ({ language }) => {
  const isHi = language === 'hi';

  const actions = [
    {
      num: '1',
      title: isHi ? 'खराब टमाटर तुरंत अलग करें' : 'Separate damaged produce now',
      desc: isHi
        ? 'संक्रमित टमाटर बाकी 100 किग्रा को भी खराब कर देंगे। अभी छांट लें।'
        : 'Infected produce will accelerate rot in the batch. Sort immediately.',
      badge: isHi ? 'तत्काल (Immediate)' : 'Immediate',
      badgeColor: 'bg-red-100 text-red-800 border-red-200',
      icon: AlertOctagon,
      iconBg: 'bg-red-500 text-white',
    },
    {
      num: '2',
      title: isHi ? 'पास का शीतगृह आरक्षित करें' : 'Reserve nearby cold storage',
      desc: isHi
        ? 'ग्रीनफ्रेश कोल्ड स्टोर (8 किमी) में 180 किग्रा जगह उपलब्ध है। 60 किग्रा तुरंत लॉक करें।'
        : 'GreenFresh Cold Store (8 km) has 180 kg available. Lock 60 kg space right away.',
      badge: isHi ? 'अति महत्वपूर्ण' : 'Urgent Action',
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      icon: Warehouse,
      iconBg: 'bg-emerald-600 text-white',
      cta: { label: isHi ? 'शीतगृह बुक करें →' : 'Book Storage →', path: '/storage' }
    },
    {
      num: '3',
      title: isHi ? 'शेष स्वस्थ उपज 24 घंटे में बेचें' : 'Sell remaining healthy crop within 24h',
      desc: isHi
        ? 'मंडी में तुरंत बेचकर पूरी कीमत (₹40/किग्रा) प्राप्त करें।'
        : 'Liquidate healthy stock at local market to capture peak market value.',
      badge: isHi ? '24 घंटे में' : 'Within 24 Hours',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: DollarSign,
      iconBg: 'bg-saffron-500 text-white',
    }
  ];

  return (
    <div className="my-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-gray-950">
            {isHi ? 'आपके लिए 3 सबसे जरूरी कदम' : 'Exactly 3 Urgent Actions for You'}
          </h3>
          <p className="text-xs sm:text-sm text-gray-600 font-semibold mt-0.5">
            {isHi ? 'बिना देरी किए इन 3 कदमों का पालन करें' : 'Follow these prioritized actions to prevent losses'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {actions.map((act) => {
          const Icon = act.icon;
          return (
            <div
              key={act.num}
              className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural hover:border-agri-400 hover:shadow-rural-lg transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-extrabold px-3 py-1 rounded-full border ${act.badgeColor}`}>
                    {act.badge}
                  </span>
                  <div className={`w-10 h-10 rounded-2xl ${act.iconBg} flex items-center justify-center shadow`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h4 className="text-lg font-black text-gray-900 leading-snug mb-2">
                  <span className="text-agri-700 mr-1.5">{act.num}.</span>
                  {act.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                  {act.desc}
                </p>
              </div>

              {act.cta && (
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <Link
                    to={act.cta.path}
                    className="w-full inline-flex items-center justify-center gap-2 bg-agri-700 hover:bg-agri-800 text-white py-3 px-4 rounded-xl font-extrabold text-sm shadow active:scale-95 transition"
                  >
                    <span>{act.cta.label}</span>
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
