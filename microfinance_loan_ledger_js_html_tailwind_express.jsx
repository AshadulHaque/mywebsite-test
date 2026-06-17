.export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Microfinance Loan Ledger</h1>
          <nav className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-xl bg-gray-900 text-white">Dashboard</button>
            <button className="px-3 py-1.5 rounded-xl hover:bg-gray-100">Clients</button>
            <button className="px-3 py-1.5 rounded-xl hover:bg-gray-100">Loans</button>
            <button className="px-3 py-1.5 rounded-xl hover:bg-gray-100">Collections</button>
            <button className="px-3 py-1.5 rounded-xl hover:bg-gray-100">Reports</button>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 grid gap-4">
          <OverviewCards />
          <Ledger />
        </div>
        <div className="grid gap-4">
          <NewClientCard />
          <NewLoanCard />
          <PostCollectionCard />
        </div>
      </main>
    </div>
  );
}

function OverviewCards() {
  const cards = [
    { label: "Active Clients", value: 128 },
    { label: "Active Loans", value: 212 },
    { label: "Portfolio (BDT)", value: "৳ 12,540,000" },
    { label: "PAR 30+", value: "1.9%" },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {cards.map((c) => (
        <div key={c.label} className="rounded-2xl p-4 bg-white shadow-sm border">
          <div className="text-sm text-gray-500">{c.label}</div>
          <div className="text-2xl font-bold mt-1">{c.value}</div>
        </div>
      ))}
    </div>
  );
}

function Ledger() {
  const rows = sampleLedgerRows();
  return (
    <div className="rounded-2xl bg-white shadow-sm border">
      <div className="p-4 border-b flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Daily Collections Ledger</h2>
          <p className="text-sm text-gray-500">Track principal + interest by installment date</p>
        </div>
        <div className="flex items-center gap-2">
          <input placeholder="Search client/loan" className="px-3 py-2 rounded-xl border w-48" />
          <select className="px-3 py-2 rounded-xl border">
            <option>All Centers</option>
            <option>Center 1</option>
            <option>Center 2</option>
          </select>
        </div>
      </div>
      <div className="overflow-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              {[
                "Date",
                "Client",
                "Loan #",
                "Center",
                "Installment #",
                "Scheduled (P+I)",
                "Paid (P)",
                "Paid (I)",
                "Penalty",
                "Balance",
                "Collector",
              ].map((h) => (
                <th key={h} className="text-left font-medium text-gray-600 px-3 py-2 border-b">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="px-3 py-2 border-b">{r.date}</td>
                <td className="px-3 py-2 border-b">{r.client}</td>
                <td className="px-3 py-2 border-b">{r.loanId}</td>
                <td className="px-3 py-2 border-b">{r.center}</td>
                <td className="px-3 py-2 border-b">{r.instNo}</td>
                <td className="px-3 py-2 border-b">৳ {fmt(r.scheduled)}</td>
                <td className="px-3 py-2 border-b">৳ {fmt(r.paidP)}</td>
                <td className="px-3 py-2 border-b">৳ {fmt(r.paidI)}</td>
                <td className="px-3 py-2 border-b">৳ {fmt(r.penalty)}</td>
                <td className="px-3 py-2 border-b">৳ {fmt(r.balance)}</td>
                <td className="px-3 py-2 border-b">{r.collector}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function NewClientCard() {
  return (
    <div className="rounded-2xl bg-white shadow-sm border p-4">
      <h3 className="font-semibold mb-2">Add New Client</h3>
      <form className="grid grid-cols-2 gap-3">
        <input placeholder="Client Name" className="px-3 py-2 rounded-xl border col-span-2" />
        <input placeholder="Phone" className="px-3 py-2 rounded-xl border" />
        <input placeholder="Center" className="px-3 py-2 rounded-xl border" />
        <input placeholder="National ID" className="px-3 py-2 rounded-xl border col-span-2" />
        <button type="button" className="mt-2 px-3 py-2 rounded-xl bg-gray-900 text-white">Save Client</button>
      </form>
    </div>
  );
}

function NewLoanCard() {
  return (
    <div className="rounded-2xl bg-white shadow-sm border p-4">
      <h3 className="font-semibold mb-2">Create Loan</h3>
      <form className="grid grid-cols-2 gap-3">
        <input placeholder="Client ID" className="px-3 py-2 rounded-xl border" />
        <input placeholder="Principal (BDT)" className="px-3 py-2 rounded-xl border" />
        <input placeholder="Interest Rate (% flat/yr)" className="px-3 py-2 rounded-xl border col-span-2" />
        <input placeholder="Term (weeks)" className="px-3 py-2 rounded-xl border" />
        <input placeholder="Disbursement Date" className="px-3 py-2 rounded-xl border" />
        <button type="button" className="mt-2 px-3 py-2 rounded-xl bg-gray-900 text-white">Create</button>
      </form>
    </div>
  );
}

function PostCollectionCard() {
  return (
    <div className="rounded-2xl bg-white shadow-sm border p-4">
      <h3 className="font-semibold mb-2">Post Collection</h3>
      <form className="grid grid-cols-2 gap-3">
        <input placeholder="Loan #" className="px-3 py-2 rounded-xl border" />
        <input placeholder="Date" className="px-3 py-2 rounded-xl border" />
        <input placeholder="Paid Principal" className="px-3 py-2 rounded-xl border" />
        <input placeholder="Paid Interest" className="px-3 py-2 rounded-xl border" />
        <input placeholder="Penalty" className="px-3 py-2 rounded-xl border" />
        <input placeholder="Collector" className="px-3 py-2 rounded-xl border" />
        <button type="button" className="mt-2 px-3 py-2 rounded-xl bg-gray-900 text-white col-span-2">Post</button>
      </form>
    </div>
  );
}

function fmt(n){
  return Number(n).toLocaleString("en-BD");
}

function sampleLedgerRows(){
  const today = new Date();
  const fmtDate = (d)=> d.toISOString().slice(0,10);
  return Array.from({length: 14}).map((_,i)=>({
    date: fmtDate(new Date(today.getFullYear(), today.getMonth(), today.getDate()-i)),
    client: i%3===0? "Rahima Akter": i%3===1? "Abdul Karim": "Selina Begum",
    loanId: "LN-" + String(1000+i),
    center: ["C1","C2","C3"][i%3],
    instNo: (i%10)+1,
    scheduled: 850,
    paidP: i%4? 600: 0,
    paidI: i%4? 250: 0,
    penalty: i%7? 0: 50,
    balance: 15000 - i*600,
    collector: ["Jamal","Shila","Rafiq"][i%3],
  }));
}
