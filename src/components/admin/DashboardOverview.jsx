import React, { useState, useEffect } from 'react';
import { 
  Inbox, Layers, Cpu, Building2, Briefcase, Clock 
} from 'lucide-react';
import { getServices, getProducts, getOrganizations, getJobs, getEnquiries } from '../../services/api';

export default function DashboardOverview({ setActiveTab }) {
  const [stats, setStats] = useState({
    enquiries: 0,
    newEnquiries: 0,
    services: 0,
    products: 0,
    organizations: 0,
    jobs: 0
  });
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      getEnquiries(),
      getServices(),
      getProducts(),
      getOrganizations(),
      getJobs()
    ]).then(([enqRes, servRes, prodRes, orgRes, jobRes]) => {
      const enqs = enqRes.data.data || [];
      setRecentEnquiries(enqs.slice(0, 5));
      setStats({
        enquiries: enqs.length,
        newEnquiries: enqs.filter(e => e.status === 'New').length,
        services: servRes.data.data?.length || 0,
        products: prodRes.data.data?.length || 0,
        organizations: orgRes.data.data?.length || 0,
        jobs: jobRes.data.data?.length || 0
      });
    }).catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const statCards = [
    { label: 'Total Enquiries', value: stats.enquiries, icon: Inbox, color: 'from-blue-600 to-indigo-600', tab: 'enquiries' },
    { label: 'New Action Leads', value: stats.newEnquiries, icon: Clock, color: 'from-emerald-600 to-teal-600', tab: 'enquiries' },
    { label: 'Active Services', value: stats.services, icon: Layers, color: 'from-cyan-600 to-blue-600', tab: 'services' },
    { label: 'Tech Products', value: stats.products, icon: Cpu, color: 'from-purple-600 to-indigo-600', tab: 'products' },
    { label: 'Organizations Served', value: stats.organizations, icon: Building2, color: 'from-amber-600 to-orange-600', tab: 'organizations' },
    { label: 'Career Listings', value: stats.jobs, icon: Briefcase, color: 'from-rose-600 to-pink-600', tab: 'jobs' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">System Dashboard</h1>
        <p className="text-xs text-slate-500 mt-1">Real-time stats and content control panel for MOVENITI website.</p>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((card, idx) => {
          const IconComp = card.icon;
          return (
            <button
              key={idx}
              onClick={() => setActiveTab(card.tab)}
              className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-400/80 shadow-xs hover:shadow-md transition-all text-left group flex items-center justify-between"
            >
              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-500">{card.label}</div>
                <div className="text-3xl font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors">
                  {loading ? '...' : card.value}
                </div>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${card.color} flex items-center justify-center text-white shadow-md`}>
                <IconComp className="w-6 h-6" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Recent Enquiries Table Preview */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Recent Client Enquiries</h3>
            <p className="text-xs text-slate-500">Incoming inquiries from website contact & WhatsApp forms.</p>
          </div>
          <button
            onClick={() => setActiveTab('enquiries')}
            className="text-xs font-bold text-sky-600 hover:text-sky-700 hover:underline"
          >
            View All Enquiries →
          </button>
        </div>

        {recentEnquiries.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">No enquiries submitted yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Client Name</th>
                  <th className="p-3">Company</th>
                  <th className="p-3">Service</th>
                  <th className="p-3">Phone</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentEnquiries.map((enq, i) => (
                  <tr key={i} className="hover:bg-slate-50/80">
                    <td className="p-3 font-bold text-slate-900">{enq.name}</td>
                    <td className="p-3 text-slate-500">{enq.company || '-'}</td>
                    <td className="p-3 text-sky-600 font-semibold">{enq.service}</td>
                    <td className="p-3 font-mono text-slate-700">{enq.phone}</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        enq.status === 'New' 
                          ? 'bg-amber-50 text-amber-700 border border-amber-200' 
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}>
                        {enq.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
