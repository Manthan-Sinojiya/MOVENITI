import React, { useState, useEffect } from 'react';
import { 
  Search, Download, Trash2, Phone, Mail 
} from 'lucide-react';
import toast from 'react-hot-toast';
import { getEnquiries, updateEnquiryStatus, deleteEnquiry, exportEnquiriesCSV } from '../../services/api';

export default function EnquiriesManager() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const fetchEnquiries = () => {
    setLoading(true);
    getEnquiries()
      .then(res => {
        if (res.data.success) {
          setEnquiries(res.data.data);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateEnquiryStatus(id, { status: newStatus });
      toast.success(`Enquiry status updated to ${newStatus}`);
      fetchEnquiries();
    } catch {
      toast.error('Failed to update enquiry status');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this client enquiry record?')) {
      try {
        await deleteEnquiry(id);
        toast.success('Enquiry deleted successfully');
        fetchEnquiries();
      } catch {
        toast.error('Failed to delete enquiry');
      }
    }
  };

  const filteredEnquiries = enquiries.filter(enq => {
    const matchesSearch = 
      (enq.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (enq.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (enq.company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (enq.service || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || enq.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statuses = ['All', 'New', 'Contacted', 'In Progress', 'Converted', 'Closed'];

  return (
    <div className="space-y-6">
      {/* Header & Export */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Enquiries & Lead Management</h1>
          <p className="text-xs text-slate-500 mt-1">Track incoming staffing, training & technology project inquiries.</p>
        </div>
        
        <a
          href={exportEnquiriesCSV()}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-sky-600 border border-slate-200 text-xs font-bold flex items-center gap-2 shadow-xs transition-colors"
        >
          <Download className="w-4 h-4" />
          <span>Export CSV</span>
        </a>
      </div>

      {/* Filters & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Search name, company, email..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          {statuses.map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                statusFilter === st 
                  ? 'bg-sky-600 text-white shadow-xs' 
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-8 text-center text-xs text-slate-400">Loading enquiries...</div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400">No enquiries match your search filter.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Contact Person</th>
                  <th className="p-4">Service Requested</th>
                  <th className="p-4">Phone / Email</th>
                  <th className="p-4">Message Detail</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredEnquiries.map((enq, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80">
                    <td className="p-4">
                      <div className="font-bold text-slate-900">{enq.name}</div>
                      <div className="text-[10px] text-slate-500">{enq.company || 'Individual Client'}</div>
                    </td>
                    <td className="p-4 font-semibold text-sky-600">{enq.service}</td>
                    <td className="p-4 space-y-0.5">
                      <div className="font-mono text-slate-800 flex items-center gap-1">
                        <Phone className="w-3 h-3 text-sky-600" />
                        <a href={`tel:${enq.phone}`} className="hover:underline">{enq.phone}</a>
                      </div>
                      <div className="text-slate-500 text-[10px] flex items-center gap-1">
                        <Mail className="w-3 h-3 text-slate-400" />
                        <a href={`mailto:${enq.email}`} className="hover:underline">{enq.email}</a>
                      </div>
                    </td>
                    <td className="p-4 max-w-xs leading-relaxed text-slate-600">
                      {enq.message}
                    </td>
                    <td className="p-4">
                      <select
                        value={enq.status}
                        onChange={e => handleStatusChange(enq._id || enq.id, e.target.value)}
                        className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-bold text-sky-700 focus:outline-none focus:border-sky-500"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Converted">Converted</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(enq._id || enq.id)}
                        className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 transition-colors"
                        title="Delete Lead"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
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
