import React from "react";
import CustomTooltip from "./CustomTooltip";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

const CustomPieChart = ({
  data,
  label,
  totalAmount,
  colors,
  showTextAnchor
}) => {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="name"
          cx="50%"
          cy="45%"          
          outerRadius={90} 
          innerRadius={65}
          minAngle={5}
          labelLine={false}
        >
          {data.map((_, index) => (
            <Cell key={index} fill={colors[index % colors.length]} />
          ))}
        </Pie>

        <Tooltip content={CustomTooltip} />

       
        {showTextAnchor && (
          <>
            <text
              x="50%"
              y="45%"
              dy={-6}
              textAnchor="middle"
              fill="#666"
              fontSize={13}
            >
              {label}
            </text>

            <text
              x="50%"
              y="45%"
              dy={14}
              textAnchor="middle"
              fill="#111"
              fontSize={22}
              fontWeight={600}
            >
              {totalAmount}
            </text>
          </>
        )}

        <Legend
          verticalAlign="bottom"
          align="center"
          iconType="circle"
          wrapperStyle={{ fontSize: 14 }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CustomPieChart;
