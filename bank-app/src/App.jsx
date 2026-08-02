import { useState } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [isFlipped, setIsFlipped] = useState(false);

  const spendingData = [
    { name: "Food", value: 40000 },
    { name: "Transport", value: 15000 },
    { name: "Entertainment", value: 25000 },
    { name: "Shopping", value: 30000 },
    { name: "Others", value: 10000 },
  ];
  const monthlyData = [
    { name: "Jan", income: 200000, expense: 150000 },
    { name: "Feb", income: 250000, expense: 180000 },
    { name: "Mar", income: 300000, expense: 220000 },
    { name: "Apr", income: 280000, expense: 250000 },
    { name: "May", income: 320000, expense: 280000 },
  ];

  const menuItems = [
    { name: "Dashboard", icon: "📊" },
    { name: "Transactions", icon: "💳" },
    { name: "Cards", icon: "💎" },
    { name: "Analytics", icon: "📈" },
    { name: "Settings", icon: "⚙️" },
  ];

  const chartData = [
    { name: "Mon", balance: 4200000 },
    { name: "Tue", balance: 4800000 },
    { name: "Wed", balance: 4500000 },
    { name: "Thu", balance: 5100000 },
    { name: "Fri", balance: 5240820 },
  ];

  const transactions = [
    { id: 1, name: "Jumia", amount: -45000, date: "Today", type: "expense" },
    {
      id: 2,
      name: "Salary",
      amount: 3100000,
      date: "Yesterday",
      type: "income",
    },
    {
      id: 3,
      name: "Netflix",
      amount: -3999,
      date: "2 days ago",
      type: "expense",
    },
    { id: 4, name: "Uber", amount: -2500, date: "3 days ago", type: "expense" },
    {
      id: 5,
      name: "Freelance",
      amount: 250000,
      date: "4 days ago",
      type: "income",
    },
    {id: 6, name: "Shop", amount: -999, date: "5 days ago", type: "expense"},
  ];
 

const filteredTransactions = transactions.filter((tx) => {
  const matchesSearch = tx.name.toLowerCase().includes(searchQuery.toLowerCase());
  const matchesFilter = filterType === 'all' || tx.type === filterType
  return matchesSearch && matchesFilter
})
  return (
    <div className="flex h-screen bg-gray-950 text-white">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900/50 backdrop-blur border-r border-gray-800 p-6">
        <h1 className="text-2xl font-bold text-cyan-400 mb-8">VICKO</h1>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                activeTab === item.name
                  ? "bg-cyan-500 text-white"
                  : "hover:bg-gray-800 text-gray-400"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <h2 className="text-3xl font-bold mb-6">{activeTab}</h2>

        {/* DASHBOARD */}
        {activeTab === "Dashboard" && (
          <div className="space-y-6">
            {/* Balance Card - keep your existing one */}
            <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-6 text-white">
              <p className="text-white/80">Total Balance</p>
              <h2 className="text-4xl font-bold mt-2">NGN 5,240,820</h2>
              <div className="h-12 mt-4">
                <svg className="w-full h-full">
                  <polyline
                    points="0,40 40,30 80,35 120,20 160,25 200,10"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pie Chart - Spending */}
              <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-4">Spending by Category</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={spendingData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                    >
                      {spendingData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `NGN${value.toLocaleString()}`}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex gap-4 flex-wrap mt-2">
                  {spendingData.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="text-sm">{item.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bar Chart - Income vs Expense */}
              <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-4">Monthly Overview</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={monthlyData}>
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      formatter={(value) => `NGN${value.toLocaleString()}`}
                    />
                    <Legend />
                    <Bar
                      dataKey="income"
                      fill="#22c55e"
                      name="Income"
                      radius={[8, 8, 0, 0]}
                    />
                    <Bar
                      dataKey="expense"
                      fill="#ef4444"
                      name="Expense"
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Transactions - keep your existing one */}
            <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4">Recent Transactions</h3>
              {/* paste your 3 recent tx here */}
            </div>
          </div>
        )}

        {/* TRANSACTIONS */}
        {activeTab === "Transactions" && (
          <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">All Transactions</h3>
              <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg font-semibold">
                + New
              </button>
            </div>

            {/* Search + Filter Bar */}
            <div className="flex gap-4 mb-6">
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-gray-800 border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500"
              />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-gray-800 border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500"
              >
                <option value="All">All</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            {/* Transactions List */}
            <div className="space-y-4">
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex justify-between items-center p-4 bg-gray-800 hover:bg-gray-700 rounded-xl transition"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === "income" ? "bg-green-500/20" : "bg-red-500/20"}`}
                      >
                        <span>{tx.type === "income" ? "💰" : "🛒"}</span>
                      </div>
                      <div>
                        <p className="font-semibold">{tx.name}</p>
                        <p className="text-sm text-gray-400">{tx.date}</p>
                      </div>
                    </div>
                    <p
                      className={`font-bold text-lg ${tx.type === "income" ? "text-green-400" : "text-red-400"}`}
                    >
                      {tx.type === "income" ? "+" : "-"}NGN
                      {Math.abs(tx.amount).toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-center text-gray-400 py-8">
                  No transactions found
                </p>
              )}
            </div>
          </div>
        )}

        {/* CARDS */}
        {activeTab === "Cards" && (
          <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-6">My Cards</h3>

            {/* Card with Flip */}
            <div
              className="relative w-full h-48 [perspective:1000px] cursor-pointer"
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <div
                className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? "[transform:rotateY(180deg)]" : ""}`}
              >
                {/* FRONT OF CARD */}
                <div className="absolute w-full h-full [backface-visibility:hidden] bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
                  <p className="text-white/80 text-sm">Vicko Debit</p>
                  <p className="text-2xl font-bold mt-8 tracking-widest">
                    •••• •••• •••• 4242
                  </p>
                  <div className="absolute bottom-6 left-6">
                    <p className="text-xs text-white/70">CARD HOLDER</p>
                    <p className="font-semibold">JOHN DOE</p>
                  </div>
                  <p className="absolute bottom-6 right-6 font-semibold">
                    12/28
                  </p>
                </div>

                {/* BACK OF CARD */}
                <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl p-6 text-white">
                  <div className="w-full h-10 bg-black mt-4"></div>
                  <div className="flex justify-end mt-4">
                    <div className="bg-white text-black px-4 py-2 rounded">
                      <span className="text-xs">CVV</span>
                      <p className="font-bold">123</p>
                    </div>
                  </div>
                  <p className="text-xs text-white/60 mt-4">
                    Click card to flip back
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button className="flex-1 bg-red-600 hover:bg-red-700 py-3 rounded-xl font-semibold">
                Freeze Card
              </button>
              <button
                onClick={() => setIsFlipped(!isFlipped)}
                className="flex-1 bg-gray-800 hover:bg-gray-700 py-3 rounded-xl font-semibold"
              >
                {isFlipped ? "Hide Details" : "Show Details"}
              </button>
            </div>
          </div>
        )}

        {/* ANALYTICS */}
        {activeTab === "Analytics" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Analytics</h2>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Stat Cards */}
              <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
                <p className="text-gray-400 text-sm">Total Spent This Month</p>
                <p className="text-3xl font-bold mt-2 text-red-400">
                  NGN 164,000
                </p>
              </div>
              <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
                <p className="text-gray-400 text-sm">Total Income</p>
                <p className="text-3xl font-bold mt-2 text-green-400">
                  NGN 3,100,000
                </p>
              </div>
              <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
                <p className="text-gray-400 text-sm">Savings Rate</p>
                <p className="text-3xl font-bold mt-2 text-cyan-400">94.7%</p>
              </div>
            </div>

            {/* Big Chart */}
            <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4">6 Month Spending Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={[
                    { name: "Mar", value: 140000 },
                    { name: "Apr", value: 180000 },
                    { name: "May", value: 155000 },
                    { name: "Jun", value: 210000 },
                    { name: "Jul", value: 168000 },
                    { name: "Aug", value: 164000 },
                  ]}
                >
                  <XAxis dataKey="name" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    formatter={(value) => `NGN${value.toLocaleString()}`}
                  />
                  <Bar dataKey="value" fill="#06b6d4" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {activeTab === "Settings" && (
          <div className="space-y-6 max-w-2xl">
            <h2 className="text-2xl font-bold">Settings</h2>

            {/* Profile */}
            <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4">Profile</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400">Full Name</label>
                  <input
                    type="text"
                    defaultValue="John Doe"
                    className="w-full mt-1 bg-gray-800 border-gray-700 rounded-lg px-4 py-2"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400">Email</label>
                  <input
                    type="email"
                    defaultValue="john@vicko.ng"
                    className="w-full mt-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2"
                  />
                </div>
              </div>
            </div>

            {/* Security */}
            <div className="bg-gray-900/50 backdrop-blur border-gray-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold mb-4">Security</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-400">
                    Add extra security to your account
                  </p>
                </div>
                <button className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg font-semibold">
                  Enable
                </button>
              </div>
            </div>

            <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-bold">
              Save Changes
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
