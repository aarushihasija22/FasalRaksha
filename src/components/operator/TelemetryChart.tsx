import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid
} from 'recharts';
import { SensorTelemetryPoint } from '../../types';

interface TelemetryChartProps {
  data: SensorTelemetryPoint[];
  language: 'hi' | 'en';
}

export const TelemetryChart: React.FC<TelemetryChartProps> = ({ data, language }) => {
  const isHi = language === 'hi';

  return (
    <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-rural">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h4 className="text-lg font-extrabold text-gray-900">
            {isHi ? 'कक्ष टेलीमेट्री और ट्रेंड्स (24 घंटे)' : 'Chamber Telemetry 24-Hour Trends'}
          </h4>
          <p className="text-xs text-gray-500 font-semibold">
            {isHi ? 'तापमान (°C) एवं आर्द्रता (%) की लाइव निगरानी' : 'Real-time multi-chamber temperature & humidity tracking'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            Sensor Verified Stream
          </span>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
            <XAxis dataKey="time" stroke="#64748B" fontSize={12} tickLine={false} />
            <YAxis stroke="#64748B" fontSize={12} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1E293B',
                borderRadius: '12px',
                border: 'none',
                color: '#FFF',
                fontSize: '12px',
                fontWeight: 'bold',
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            <Line
              type="monotone"
              dataKey="chamberA01Temp"
              name="A-01 Potato (°C)"
              stroke="#16A34A"
              strokeWidth={3}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="chamberB01Hum"
              name="B-01 Tomato Hum (%)"
              stroke="#D97706"
              strokeWidth={3}
              dot={{ r: 3 }}
            />
            <Line
              type="monotone"
              dataKey="chamberB02Temp"
              name="B-02 Apple (°C)"
              stroke="#DC2626"
              strokeWidth={3}
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};