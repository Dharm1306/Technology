import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const DashboardChart = ({
  title,
  data = [],
  dataKey = 'count',
  xKey = 'month',
  color = '#09090B',
}) => (
  <div className="admin-card p-6 space-y-4">
    <h3 className="font-heading text-lg font-bold text-[#09090B]">{title}</h3>
    {data.length === 0 ? (
      <p className="text-xs text-[#71717A] py-12 text-center">No chart data recorded yet.</p>
    ) : (
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" vertical={false} />
            <XAxis
              dataKey={xKey}
              stroke="#52525B"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#52525B"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E4E4E7',
                borderRadius: '10px',
                color: '#09090B',
                fontSize: '12px',
              }}
            />
            <Bar dataKey={dataKey} fill={color} radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    )}
  </div>
);

export default DashboardChart;
