import React, { useState, useRef } from 'react';
import { Upload, Link as LinkIcon, Check, Loader2, Image as ImageIcon, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { uploadImage } from '../../services/api';

export default function ImageUploader({ value, onChange, label = 'Upload Image', placeholder = 'https://...' }) {
  const [uploading, setUploading] = useState(false);
  const [tab, setTab] = useState('upload'); // 'upload' or 'url'
  const fileInputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be under 10MB');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setUploading(true);
    try {
      const res = await uploadImage(formData);
      if (res.data.success && res.data.url) {
        onChange(res.data.url);
        toast.success('Image uploaded successfully!');
      } else {
        toast.error('Failed to upload image');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error uploading file');
      console.error(err);
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="block text-slate-700 font-semibold text-xs">{label}</label>
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-[10px]">
          <button
            type="button"
            onClick={() => setTab('upload')}
            className={`px-2 py-0.5 rounded font-semibold transition-colors ${
              tab === 'upload' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            File Upload
          </button>
          <button
            type="button"
            onClick={() => setTab('url')}
            className={`px-2 py-0.5 rounded font-semibold transition-colors ${
              tab === 'url' ? 'bg-sky-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            URL Input
          </button>
        </div>
      </div>

      {tab === 'upload' ? (
        <div className="space-y-2">
          <div
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-4 text-center cursor-pointer transition-all ${
              uploading 
                ? 'border-sky-500 bg-sky-50/50' 
                : 'border-slate-300 hover:border-sky-500 bg-slate-50/60 hover:bg-slate-50'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            {uploading ? (
              <div className="flex items-center justify-center gap-2 text-sky-600 text-xs font-medium py-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Uploading image to server...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-1.5 py-1">
                <Upload className="w-6 h-6 text-sky-600" />
                <div className="text-xs font-semibold text-slate-800">
                  Click or drag image to upload
                </div>
                <div className="text-[10px] text-slate-500">
                  Supports JPG, PNG, WEBP, SVG (Max 10MB)
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <LinkIcon className="w-4 h-4 text-slate-400" />
          </div>
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:border-sky-500 focus:bg-white font-mono"
          />
        </div>
      )}

      {/* Live Preview Thumbnail Box */}
      {value && (
        <div className="mt-3 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-12 h-12 rounded-lg bg-white overflow-hidden border border-slate-200 shrink-0 flex items-center justify-center">
              <img
                src={value}
                alt="Uploaded preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <ImageIcon className="w-5 h-5 text-slate-400 hidden group-has-[img[style*='display: none']]:block" />
            </div>
            <div className="truncate">
              <div className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>Image Selected</span>
              </div>
              <div className="text-[10px] text-slate-500 font-mono truncate max-w-xs">{value}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClear}
            className="p-1.5 rounded-lg bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 transition-colors"
            title="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
