import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Eye, EyeOff, Layers, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import { getServices, createService, updateService, deleteService } from '../../services/api';
import ImageUploader from './ImageUploader';

export default function ServicesManager() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    icon: 'Briefcase',
    shortDescription: '',
    description: '',
    features: '',
    image: '',
    status: true
  });

  const fetchServices = () => {
    setLoading(true);
    getServices()
      .then(res => {
        if (res.data.success) {
          setServices(res.data.data);
        }
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title || '',
        slug: item.slug || '',
        icon: item.icon || 'Briefcase',
        shortDescription: item.shortDescription || '',
        description: item.description || '',
        features: Array.isArray(item.features) ? item.features.join('\n') : '',
        image: item.image || '',
        status: item.status !== undefined ? item.status : true
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        slug: '',
        icon: 'Briefcase',
        shortDescription: '',
        description: '',
        features: '',
        image: '',
        status: true
      });
    }
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      features: formData.features.split('\n').filter(f => f.trim() !== '')
    };

    try {
      if (editingItem) {
        await updateService(editingItem._id || editingItem.id, payload);
        toast.success('Service updated successfully');
      } else {
        await createService(payload);
        toast.success('Service created successfully');
      }
      setModalOpen(false);
      fetchServices();
    } catch {
      toast.error('Failed to save service');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await deleteService(id);
        toast.success('Service deleted successfully');
        fetchServices();
      } catch {
        toast.error('Failed to delete service');
      }
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      await updateService(item._id || item.id, { ...item, status: !item.status });
      toast.success(`Service status changed to ${!item.status ? 'Published' : 'Hidden'}`);
      fetchServices();
    } catch {
      toast.error('Failed to update service status');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Services CMS</h1>
          <p className="text-xs text-slate-500 mt-1">Manage corporate recruitment, staffing & technology services.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-sky-600/20 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {/* Table List */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-8 text-center text-xs text-slate-400">Loading services...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-4">Title</th>
                  <th className="p-4">Icon</th>
                  <th className="p-4">Short Description</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {services.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80">
                    <td className="p-4 font-bold text-slate-900 flex items-center gap-3">
                      {item.image ? (
                        <img src={item.image} alt={item.title} className="w-8 h-8 rounded-lg object-cover border border-slate-200 shrink-0" />
                      ) : (
                        <Layers className="w-4 h-4 text-sky-600 shrink-0" />
                      )}
                      <span>{item.title}</span>
                    </td>
                    <td className="p-4 font-mono text-sky-600 font-semibold">{item.icon}</td>
                    <td className="p-4 max-w-xs truncate text-slate-500">{item.shortDescription}</td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggleStatus(item)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          item.status 
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {item.status ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        <span>{item.status ? 'Published' : 'Hidden'}</span>
                      </button>
                    </td>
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

      {/* Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {editingItem ? 'Edit Service' : 'Add New Service'}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Service Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                  placeholder="e.g. Executive Talent Acquisition"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Icon Name (Lucide)</label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={e => setFormData({ ...formData, icon: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                  placeholder="Users, Briefcase, Award..."
                />
              </div>

              {/* Integrated Image Uploader */}
              <ImageUploader
                label="Service Header / Card Image"
                value={formData.image}
                onChange={url => setFormData({ ...formData, image: url })}
                placeholder="https://..."
              />

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Short Description *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.shortDescription}
                  onChange={e => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                  placeholder="Summary shown on home grid cards..."
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Full Detailed Description *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                  placeholder="Complete service explanation..."
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">Features List (1 per line)</label>
                <textarea
                  rows={3}
                  value={formData.features}
                  onChange={e => setFormData({ ...formData, features: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
                  placeholder="Executive Headhunting&#10;Technical Candidate Screening&#10;Placement Guarantee"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="status"
                  checked={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.checked })}
                  className="rounded bg-slate-50 border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                <label htmlFor="status" className="text-slate-700 font-medium">Publish on Public Website</label>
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
                  <span>Save Service</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
