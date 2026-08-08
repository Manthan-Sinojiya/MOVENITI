import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Building2, X, Save } from 'lucide-react';
import { getOrganizations, createOrganization, updateOrganization, deleteOrganization } from '../../services/api';
import ImageUploader from './ImageUploader';

export default function OrganizationsManager() {
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    logoText: '',
    category: 'Enterprise',
    logo: '',
    website: '#',
    status: true
  });

  const fetchOrgs = () => {
    setLoading(true);
    getOrganizations()
      .then(res => {
        if (res.data.success) {
          setOrgs(res.data.data);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchOrgs();
  }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name || '',
        logoText: item.logoText || '',
        category: item.category || 'Enterprise',
        logo: item.logo || '',
        website: item.website || '#',
        status: item.status !== undefined ? item.status : true
      });
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        logoText: '',
        category: 'Enterprise',
        logo: '',
        website: '#',
        status: true
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingItem) {
      await updateOrganization(editingItem._id || editingItem.id, formData);
    } else {
      await createOrganization(formData);
    }
    setModalOpen(false);
    fetchOrgs();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this organization entry?')) {
      await deleteOrganization(id);
      fetchOrgs();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Organizations Served CMS</h1>
          <p className="text-xs text-slate-500 mt-1">Manage the marquee wall of 19+ organizations catered to by MOVENITI.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-sky-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Organization</span>
        </button>
      </div>

      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-8 text-center text-xs text-slate-400">Loading organizations...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Organization Name</th>
                  <th className="p-4">Short Logo Tag</th>
                  <th className="p-4">Industry Category</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orgs.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80">
                    <td className="p-4 font-bold text-slate-900 flex items-center gap-3">
                      {item.logo ? (
                        <img src={item.logo} alt={item.name} className="w-7 h-7 rounded-lg object-contain bg-slate-50 p-0.5 border border-slate-200 shrink-0" />
                      ) : (
                        <Building2 className="w-4 h-4 text-sky-600 shrink-0" />
                      )}
                      <span>{item.name}</span>
                    </td>
                    <td className="p-4 font-mono text-sky-600 font-semibold">{item.logoText || '-'}</td>
                    <td className="p-4 text-slate-500">{item.category || 'Enterprise'}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleOpenModal(item)}
                        className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-sky-700 border border-slate-200 transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(item._id || item.id)}
                        className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 transition-colors"
                        title="Delete"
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

      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {editingItem ? 'Edit Organization' : 'Add Organization'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Organization Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                  placeholder="e.g. Maruti Suzuki"
                />
              </div>

              <ImageUploader
                label="Organization Logo Image (Optional)"
                value={formData.logo || ''}
                onChange={url => setFormData({ ...formData, logo: url })}
                placeholder="https://..."
              />

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Logo Text Tag (1-3 words)</label>
                <input
                  type="text"
                  value={formData.logoText}
                  onChange={e => setFormData({ ...formData, logoText: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                  placeholder="e.g. Maruti"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Industry Domain</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                  placeholder="e.g. Automotive / IT Services"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold flex items-center gap-2 shadow-md shadow-sky-600/20"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Entry</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
