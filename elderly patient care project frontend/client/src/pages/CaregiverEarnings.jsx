export default function CaregiverEarnings() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Earnings Summary</h1>
        <p className="text-gray-500 mt-1">Track your income and completed service payout history.</p>
        
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
            <span className="text-sm font-medium text-emerald-800">Total Payout</span>
            <p className="text-2xl font-bold text-emerald-900 mt-1">$0.00</p>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <span className="text-sm font-medium text-blue-800">Pending Clearance</span>
            <p className="text-2xl font-bold text-blue-900 mt-1">$0.00</p>
          </div>
        </div>
      </div>
    </div>
  );
}