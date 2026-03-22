"use client";
import React, { useState, useEffect } from 'react';
import { Save, FileDown, Thermometer, Settings, ClipboardList, AlertCircle, CheckCircle } from 'lucide-react';

export default function HVACApp() {
  const [logs, setLogs] = useState([]);
  const [formData, setFormData] = useState({ studio: 'Studio 1', remote: '', actual: '', note: '' });

  // Fungsi simpan ke local storage agar data tidak hilang saat refresh (sementara sebelum pakai Database)
  useEffect(() => {
    const savedLogs = localStorage.getItem('hvac_logs');
    if (savedLogs) setLogs(JSON.parse(savedLogs));
  }, []);

  const getStatusColor = (temp) => {
    if (temp < 22.5) return 'text-blue-500'; 
    if (temp > 23.9) return 'text-red-500 font-bold'; 
    return 'text-green-600'; 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    
    const newEntry = {
      id: Date.now(),
      time: timeString,
      ...formData,
      actual: parseFloat(formData.actual)
    };
    
    const updatedLogs = [newEntry, ...logs];
    setLogs(updatedLogs);
    localStorage.setItem('hvac_logs', JSON.stringify(updatedLogs)); // Simpan di browser
    setFormData({ ...formData, remote: '', actual: '', note: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">HVAC MONITORING</h1>
            <p className="text-slate-500 text-sm font-medium">QBIG BSD CITY XXI • Terminal Input</p>
          </div>
          <div className="flex gap-2">
             <button onClick={() => {localStorage.clear(); setLogs([])}} className="text-xs text-red-500 underline">Reset Data</button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* FORM PANEL */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 border border-white">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                <ClipboardList size={16}/> Input Data Baru
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 ml-1">LOKASI</label>
                  <select 
                    className="w-full p-3 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 font-semibold"
                    value={formData.studio}
                    onChange={(e) => setFormData({...formData, studio: e.target.value})}
                  >
                    <option>Studio 1</option><option>Studio 2</option><option>Studio 3</option><option>Lobby</option><option>Koridor</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 ml-1">REMOTE (°C)</label>
                    <input type="number" required placeholder="22" 
                      className="w-full p-3 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 font-bold"
                      value={formData.remote}
                      onChange={(e) => setFormData({...formData, remote: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 ml-1">AKTUAL (°C)</label>
                    <input type="number" step="0.1" required placeholder="23.5"
                      className="w-full p-3 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 font-bold text-blue-600"
                      value={formData.actual}
                      onChange={(e) => setFormData({...formData, actual: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 ml-1">CATATAN</label>
                    <textarea placeholder="Kondisi ruangan..." 
                      className="w-full p-3 bg-slate-100 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 text-sm"
                      value={formData.note}
                      onChange={(e) => setFormData({...formData, note: e.target.value})}
                    />
                </div>
                <button className="w-full py-4 bg-slate-900 hover:bg-blue-600 text-white rounded-2xl font-bold transition-all transform active:scale-95 shadow-lg shadow-blue-200">
                  SIMPAN DATA
                </button>
              </form>
            </div>
          </div>

          {/* TABLE PANEL */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-white overflow-hidden">
              <div className="p-5 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
                <span className="text-xs font-black text-slate-400 uppercase tracking-tighter">Riwayat Log Hari Ini</span>
                <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-1 rounded-lg">Target: 22.5°C - 23.9°C</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-[10px] text-slate-400 uppercase font-black border-b border-slate-50">
                      <th className="p-4 text-center w-20">Jam</th>
                      <th className="p-4 text-left">Lokasi</th>
                      <th className="p-4 text-center">Rem</th>
                      <th className="p-4 text-center">Aktual</th>
                      <th className="p-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {logs.length === 0 && (
                      <tr><td colSpan="5" className="p-10 text-center text-slate-300 text-sm italic">Belum ada data masuk</td></tr>
                    )}
                    {logs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-4 text-center font-mono text-xs text-slate-400">{log.time}</td>
                        <td className="p-4 font-bold text-slate-700">{log.studio}</td>
                        <td className="p-4 text-center text-sm font-medium">{log.remote}°</td>
                        <td className={`p-4 text-center text-lg font-black ${getStatusColor(log.actual)}`}>{log.actual}°</td>
                        <td className="p-4">
                          <div className="flex justify-center">
                            {log.actual >= 22.5 && log.actual <= 23.9 ? (
                              <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                            ) : (
                              <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
