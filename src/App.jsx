import { useState } from "react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Legend

} from "recharts";


import './App.css'

const revenueData = [
  { city: "Goa", revenue: 65000},
  { city: "Delhi", revenue: 45000},
  { city: "Mumbai", revenue: 38000},
  { city: "jaipur", revenue: 30000},
  { city: "Manali", revenue: 22000},
  { city: "Bangalore", revenue: 17000}
];

const totalRevenue = revenueData.reduce(
  (total, item) => total + item.revenue, 0
);

const bookingData =[
  { name: "Completed", value: 13, fill: "#22c55e"},
  { name: "Cancelled", value: 2, fill: "#ef4444"}
];

const totalBookings = bookingData.reduce(
  (total, booking) => total + booking.value, 0
);

const CompletedBookings = bookingData.find(
  (booking) => booking.name === "Completed"
).value;

const completionRate =
  (CompletedBookings / totalBookings) * 100;

function App() {

  const [selectedCity, setSelectedCity] = useState("All Cities");

  const filteredRevenueData =
    selectedCity === "All Cities"
      ? revenueData
      : revenueData.filter(
        (item) => item.city === selectedCity
      );
  
  const totalRevenue = filteredRevenueData.reduce(
    (total, item) => total + item.revenue, 0
  );
  return (
    <div className="dashboard">
      <h1>Airbnb Analytics Dashboard</h1>
      <p>Porperty Performance Dashboard</p>
    
    <div className="city-filter">
      <label>Select City: </label>

      <select
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.target.value)}
      >
        <option value="All Cities">All Cities</option>

        {revenueData.map((item) => (
          <option key={item.city} value={item.city}>
            {item.city}
          </option>
        ))}
      </select>
    </div>

      <div className="kpi-container">
        <div className="kpi-card">
          <h3>Total Listings</h3>
          <h2>12</h2>
        </div>

        <div className="kpi-card">
          <h3>Total Bookings</h3>
          <h2>{totalBookings}</h2>
        </div>

        <div className="kpi-card">
          <h3>Total Revenue</h3>
          <h2>${totalRevenue.toLocaleString()}</h2>
        </div>

        <div className="kpi-card">
          <h3>Average Rating</h3>
          <h2>4.67 ⭐</h2>
        </div>
        <div className="kpi-card">
          <h3>Booking Completion Rate</h3>
          <h2>{completionRate.toFixed(2)}%</h2>
        </div>
        </div>
      
      <div className="revenue-chart">
        <h2>Revenue by City</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={filteredRevenueData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="city" />
            <YAxis />
            <Tooltip
              cursor={false}
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #38bdf8",
                borderRadius: "10px"
              }}
              labelStyle={{ color: "white"}}
              itemStyle={{ color: "#38bdf8"}}
            />
            <Bar
              dataKey="revenue"
              fill="#38bdf8" 
              maxBarSize={80}
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="revenue-chart">
        <h2>Booking Status Analysis</h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={bookingData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            />
            <Tooltip
              cursor={{ fill: "#334155"}}
              contentStyle={{
                backgroundColor: "#0f172a",
                border: "1px solid #38bdf8",
                borderRadius: "10px"
              }}
              labelStyle={{ color: "white" }}
              itemStyle={{ color: "#38bdf8"}}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default App