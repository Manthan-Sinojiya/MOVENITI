import React, { useState, useEffect } from 'react';
import { Save, CheckCircle2, ShieldCheck, Globe, MessageSquare, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { updateSettings } from '../../services/api';
import ImageUploader from './ImageUploader';

export default function SettingsManager() {
  const { settings, setSettings, refreshSettings } = useAuth();
  const [formData, setFormData] = useState({ ...settings });
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setFormData({ ...settings });
  }, [settings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaveSuccess(false);

    try {
      const res = await updateSettings(formData);
      if (res.data.success) {
        setSettings(res.data.data);
        setSaveSuccess(true);
        toast.success('Website settings saved successfully!');
        refreshSettings();
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        toast.error('Failed to update website settings');
      }
    } catch (err) {
      toast.error('Error saving website settings');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Global Website Settings</h1>
          <p className="text-xs text-slate-500 mt-1">Manage brand assets, contact info, WhatsApp defaults, hero copy and SEO metadata.</p>
        </div>
        
        {saveSuccess && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
            <CheckCircle2 className="w-4 h-4" />
            <span>Settings Saved!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        
        {/* Box 1: Brand & Visual Assets (Logo & Hero Image Uploads) */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <ImageIcon className="w-4 h-4 text-sky-600" />
            <span>Brand & Visual Assets</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ImageUploader
              label="Website Brand Logo Image"
              value={formData.logoUrl || ''}
              onChange={url => setFormData({ ...formData, logoUrl: url })}
              placeholder="https://..."
            />

            <ImageUploader
              label="Hero Section Main Image"
              value={formData.heroImage || ''}
              onChange={url => setFormData({ ...formData, heroImage: url })}
              placeholder="https://..."
            />
          </div>
        </div>

        {/* Box 2: Corporate Credentials & Contact Info */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShieldCheck className="w-4 h-4 text-sky-600" />
            <span>Company Credentials & Contact Info</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Company Name</label>
              <input
                type="text"
                value={formData.companyName || ''}
                onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Registration Number</label>
              <input
                type="text"
                value={formData.registrationNo || ''}
                onChange={e => setFormData({ ...formData, registrationNo: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">Phone Number</label>
              <input
                type="text"
                value={formData.phone || ''}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Official Email</label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Office Address</label>
            <textarea
              rows={2}
              value={formData.officeAddress || ''}
              onChange={e => setFormData({ ...formData, officeAddress: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>
        </div>

        {/* Box 3: WhatsApp Settings */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            <span>WhatsApp Integration Settings</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-semibold mb-1">WhatsApp Number (Digits with Country Code)</label>
              <input
                type="text"
                value={formData.whatsappNumber || ''}
                onChange={e => setFormData({ ...formData, whatsappNumber: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white font-mono"
                placeholder="911204256430"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-semibold mb-1">Default WhatsApp Message</label>
              <input
                type="text"
                value={formData.whatsappDefaultMsg || ''}
                onChange={e => setFormData({ ...formData, whatsappDefaultMsg: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Box 4: Homepage Copy Settings */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
            <Globe className="w-4 h-4 text-sky-600" />
            <span>Hero Section Copy</span>
          </h3>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Hero Title</label>
            <input
              type="text"
              value={formData.heroTitle || ''}
              onChange={e => setFormData({ ...formData, heroTitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">Hero Subtitle</label>
            <textarea
              rows={3}
              value={formData.heroSubtitle || ''}
              onChange={e => setFormData({ ...formData, heroSubtitle: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-semibold mb-1">About Page Detailed Description (Use double newlines \n\n for paragraphs)</label>
            <textarea
              rows={6}
              value={formData.aboutDescription || ''}
              onChange={e => setFormData({ ...formData, aboutDescription: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:outline-none focus:border-sky-500 focus:bg-white font-sans leading-relaxed"
              placeholder="Enter full company description..."
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-sky-600/20 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving Changes...' : 'Save All Settings'}</span>
          </button>
        </div>

      </form>
    </div>
  );
}
