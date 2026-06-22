import React, { useState } from "react";
import { CarCrashIcon, MedicalBagIcon, SolidFireIcon } from "./CustomIcons";
import { createPortal } from "react-dom";
import api from "../api/axios";
import Swal from "sweetalert2";
import {
  ExclamationCircleIcon,
  MapPinIcon,
  UserCircleIcon,
  EyeIcon,
  FireIcon,
  TruckIcon,
  LifebuoyIcon,
  CheckBadgeIcon,
  ArrowPathIcon,
  XMarkIcon,
  ArrowLeftIcon,
  InformationCircleIcon,
  HeartIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/outline";

const Table = ({ incidents = [], onSelectIncident, activeId, onRefresh }) => {
  const [viewedIncident, setViewedIncident] = useState(null);

  // دالة تحديث الحالة وربطها بباك إيند مجاهد
  const handleStatusUpdate = async (e, id, newStatus) => {
    e.stopPropagation(); // منع اختيار الصف عند الضغط على الزرار
    try {
      const token = localStorage.getItem("token");

      // نداء الـ PUT endpoint اللي مجاهد محدده
      await api.put(
        `/api/v1/incidents/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // تحديث البيانات في الصفحة الرئيسية فوراً
      onRefresh();

      Swal.fire({
        title: "Status Updated",
        text: `Incident is now ${newStatus.toUpperCase()}`,
        icon: "success",
        background: "#1a1a1a",
        color: "#fff",
        confirmButtonColor: "#dc2626",
        timer: 2000
      });
    } catch (err) {
      console.error("Update failed", err);
      Swal.fire({
        title: "Update Failed",
        text: err.response?.data?.message || "Could not update status",
        icon: "error",
        background: "#1a1a1a",
        color: "#fff"
      });
    }
  };

  const getIconData = (type) => {
    const t = type?.toLowerCase() || "";
    if (t.includes("fire")) return { 
        icon: <SolidFireIcon className="w-5 h-5" />, 
        color: "text-red-600 dark:text-red-400", 
        bg: "bg-red-100 dark:bg-red-500/15",
        activeBg: "bg-red-600 text-white", hoverBg: "hover:bg-red-50 dark:hover:bg-red-500/10" };
    if (t.includes("accident") || t.includes("car")) return { 
        icon: <CarCrashIcon className="w-5 h-5" />, 
        color: "text-orange-600 dark:text-orange-400", 
        bg: "bg-orange-100 dark:bg-orange-500/15",
        activeBg: "bg-orange-600 text-white", hoverBg: "hover:bg-orange-50 dark:hover:bg-orange-500/10" };
    if (t.includes("medical") || t.includes("help")) return { 
        icon: <MedicalBagIcon className="w-5 h-5" />, 
        color: "text-blue-600 dark:text-blue-400", 
        bg: "bg-blue-100 dark:bg-blue-500/15",
        activeBg: "bg-blue-600 text-white", hoverBg: "hover:bg-blue-50 dark:hover:bg-blue-500/10" };
    return { 
        icon: <InformationCircleIcon className="w-5 h-5" />, 
        color: "text-slate-600 dark:text-gray-400", 
        bg: "bg-slate-100 dark:bg-white/10",
        activeBg: "bg-slate-600 text-white", hoverBg: "hover:bg-slate-50 dark:hover:bg-white/5" };
  };

  return (
    <div className="p-7 relative overflow-hidden w-full">
      {/* Table Header */}
      <div className="grid grid-cols-7 px-6 mb-5 text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 dark:text-gray-400 border-b border-slate-300 dark:border-white/5 pb-4">
          <div className="col-span-1">ID & Type</div>
          <div className="text-center">Source</div>
          <div className="text-center">Location</div>
          <div className="text-center">Confidence</div>
          <div className="text-center">Status</div>
          <div className="text-center">Created At</div>
          <div className="text-right pr-4">Quick Actions</div>
        </div>

        {/* Table Body */}
        <div className="space-y-4 overflow-y-auto max-h-[400px] pl-2 pr-2 custom-scroll divide-y divide-dashed divide-slate-300 dark:divide-white/10">
          {incidents.length === 0 ? (
            <div className="text-center py-10 text-slate-900 dark:text-gray-400 font-black uppercase tracking-widest text-xs">
              No Active Incidents Detected
            </div>
          ) : (
            incidents.map((incident) => (
              <div
                key={incident.id}
                onClick={() => onSelectIncident(incident)}
              className={`grid grid-cols-7 items-center p-4 rounded-2xl cursor-pointer transition-all duration-300 border ${
                  activeId === incident.id
                    ? "bg-red-600/15 border-red-500/50 shadow-[0_0_25px_rgba(220,38,38,0.15)] scale-[1.01]"
                    : `bg-white/95 dark:bg-white/5 border-slate-300 dark:border-white/5 ${getIconData(incident.type).hoverBg} hover:border-slate-400 dark:hover:border-white/20 hover:shadow-md hover:-translate-y-0.5`
                }`}
              >
                {/* Type & ID */}
                <div className="col-span-1 flex items-center gap-3">
                  {(() => {
                    const iconData = getIconData(incident.type);
                    return (
                      <div
                        className={`p-2 rounded-xl transition-colors ${
                          activeId === incident.id ? iconData.activeBg : `${iconData.bg} ${iconData.color}`
                        }`}
                      >
                        {iconData.icon}
                      </div>
                    );
                  })()}
                  <div>
                    <p className="text-[11px] text-slate-800 dark:text-white font-black leading-tight uppercase">
                      {incident.type}
                    </p>
                    <p className="text-[9px] text-slate-900 dark:text-gray-400 font-bold tracking-tighter mt-0.5">
                      #{incident.id?.toString().substring(0, 8)}
                    </p>
                  </div>
                </div>

                {/* Source Badge */}
                <div className="flex justify-center items-center">
                  <span className={`text-[9px] font-black px-3 py-1.5 rounded-full border tracking-widest uppercase text-center flex items-center justify-center min-w-[100px] ${
                    (incident.source && incident.source.toLowerCase().includes('citizen')) || !incident.ai_confidence
                      ? "bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-600/10 dark:text-purple-400 dark:border-purple-500/20"
                      : "bg-cyan-100 text-cyan-800 border-cyan-300 dark:bg-cyan-600/10 dark:text-cyan-400 dark:border-cyan-500/20"
                  }`}>
                    {(incident.source && incident.source.toLowerCase().includes('citizen')) || !incident.ai_confidence
                      ? "Citizen Report"
                      : "AI Camera"}
                  </span>
                </div>

                {/* Location */}
                <div className="flex justify-center items-center gap-2 text-[10px] font-bold text-slate-900 dark:text-gray-300">
                  <MapPinIcon className="w-4 h-4 text-slate-600 dark:text-gray-500/60" />
                  {incident.latitude?.toFixed(4)},{" "}
                  {incident.longitude?.toFixed(4)}
                </div>

                {/* AI Confidence */}
                <div className="text-center">
                  <span className="text-[10px] font-black text-slate-900 dark:text-white/50 tracking-widest">
                    {incident.ai_confidence
                      ? `${(incident.ai_confidence * 100).toFixed(0)}%`
                      : "N/A"}
                  </span>
                </div>

                {/* Status Badge */}
                <div className="text-center">
                  <span
                    className={`text-[9px] font-black px-4 py-1.5 rounded-full border tracking-widest uppercase ${
                      incident.status === "reported"
                        ? "bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-600/10 dark:text-yellow-400 dark:border-yellow-500/20 animate-pulse"
                        : incident.status === "verified"
                          ? "bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-600/10 dark:text-blue-400 dark:border-blue-500/20"
                          : "bg-green-100 text-green-700 border-green-300 dark:bg-green-600/10 dark:text-green-400 dark:border-green-500/20"
                    }`}
                  >
                    {incident.status}
                  </span>
                </div>

                {/* Time */}
                <div className="text-center text-[10px] font-black text-slate-900 dark:text-white/40 tracking-tighter italic">
                  {incident.created_at
                    ? new Date(incident.created_at).toLocaleTimeString()
                    : "Just now"}
                </div>

                {/* Actions */}
                <div className="text-right flex justify-end gap-2 pr-2">
                  {/* زرار الـ Verify يظهر فقط لو الحالة reported */}
                  {incident.status === "reported" && (
                    <button
                      onClick={(e) =>
                        handleStatusUpdate(e, incident.id, "verified")
                      }
                      className="p-2.5 bg-green-600/20 text-green-500 rounded-xl border border-green-500/30 hover:bg-green-600 hover:text-white transition-all active:scale-90"
                      title="Verify Incident"
                    >
                      <CheckBadgeIcon className="w-4 h-4" />
                    </button>
                  )}

                  {/* زرار الـ Resolve يظهر لو الحالة verified */}
                  {incident.status === "verified" && (
                    <button
                      onClick={(e) =>
                        handleStatusUpdate(e, incident.id, "resolved")
                      }
                      className="p-2.5 bg-blue-600/20 text-blue-500 rounded-xl border border-blue-500/30 hover:bg-blue-600 hover:text-white transition-all active:scale-90"
                      title="Mark as Resolved"
                    >
                      <ArrowPathIcon className="w-4 h-4" />
                    </button>
                  )}

                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setViewedIncident(incident);
                    }}
                    className="p-2.5 bg-white/95 dark:bg-white/5 rounded-xl border border-slate-300 dark:border-white/10 hover:bg-red-600 hover:border-red-500 transition-all text-slate-900 dark:text-white hover:text-white group"
                    title="View Incident Image"
                  >
                    <EyeIcon className="w-4 h-4 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      {/* Image View Modal */}
      {viewedIncident && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="bg-white/80 backdrop-blur-3xl dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/10 rounded-3xl flex flex-col w-full max-w-4xl max-h-[85vh] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            
            {/* Header */}
            <div className="flex-none flex items-center justify-between p-4 sm:px-6 border-b border-slate-300 dark:border-white/5 bg-white/95 dark:bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setViewedIncident(null)}
                  className="flex items-center gap-2 px-4 py-2 bg-white/95 dark:bg-white/5 hover:bg-white dark:hover:bg-white/10 rounded-xl transition-all text-slate-800 dark:text-white border border-slate-300 dark:border-white/10 group"
                >
                  <ArrowLeftIcon className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  <span className="text-xs font-black tracking-widest uppercase">Back</span>
                </button>
                <div className="h-8 w-px bg-slate-400 dark:bg-white/10 hidden sm:block"></div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-500/20 text-red-500 rounded-lg hidden sm:block">
                    <EyeIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-slate-800 dark:text-white font-black text-lg sm:text-xl tracking-widest uppercase leading-tight">
                      Spectator View
                    </h3>
                    <p className="text-slate-900 dark:text-gray-400 font-bold text-[10px] sm:text-xs uppercase tracking-widest">
                      ID: #{viewedIncident.id?.toString().substring(0, 8)}
                    </p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setViewedIncident(null)}
                className="p-2 bg-white/5 hover:bg-red-600 rounded-xl transition-all text-gray-400 hover:text-white"
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Image Container */}
            <div className="flex-1 min-h-0 bg-black/80 relative flex items-center justify-center overflow-hidden">
              <img 
                src={`${api.defaults.baseURL}/api/v1/image/${viewedIncident.id}`} 
                alt="Incident Frame" 
                className="max-w-full max-h-full object-contain mx-auto"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="hidden flex-col items-center justify-center gap-4 text-slate-900 dark:text-gray-400 font-black uppercase tracking-[0.2em] text-sm w-full h-full">
                <ExclamationCircleIcon className="w-16 h-16 opacity-50" />
                <span>No visual feed available</span>
              </div>
              
              {/* Overlay Badges */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></div>
                <span className="text-white text-[10px] font-black tracking-widest uppercase">REC</span>
              </div>
              
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-lg hidden sm:block">
                <span className="text-white/80 text-[10px] font-mono tracking-widest">
                  COORD: {viewedIncident.latitude?.toFixed(4)}, {viewedIncident.longitude?.toFixed(4)}
                </span>
              </div>
              
              <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 shadow-lg">
                <span className="text-white/80 text-[10px] font-mono tracking-widest">
                  {new Date(viewedIncident.created_at || Date.now()).toISOString().replace('T', ' ').substring(0, 19)}
                </span>
              </div>
            </div>

            {/* Footer Details */}
            <div className="flex-none grid grid-cols-3 divide-x divide-slate-300 dark:divide-white/5 bg-white/95 dark:bg-white/[0.02] border-t border-slate-300 dark:border-white/5">
              <div className="p-4 text-center">
                <p className="text-[10px] text-slate-900 dark:text-gray-400 font-bold uppercase tracking-widest mb-1">Type</p>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-white font-black uppercase tracking-wider">{viewedIncident.type}</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-[10px] text-slate-900 dark:text-gray-400 font-bold uppercase tracking-widest mb-1">AI Confidence</p>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-white font-black uppercase tracking-wider">
                  {viewedIncident.ai_confidence ? `${(viewedIncident.ai_confidence * 100).toFixed(0)}%` : "N/A"}
                </p>
              </div>
              <div className="p-4 text-center flex flex-col items-center justify-center">
                <p className="text-[10px] text-slate-900 dark:text-gray-400 font-bold uppercase tracking-widest mb-1">Status</p>
                <span className={`text-[9px] sm:text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${
                  viewedIncident.status === "reported"
                    ? "bg-yellow-100 text-yellow-700 border border-yellow-300 dark:bg-yellow-500/10 dark:text-yellow-500 dark:border-yellow-500/20"
                    : viewedIncident.status === "verified"
                      ? "bg-blue-100 text-blue-700 border border-blue-300 dark:bg-blue-500/10 dark:text-blue-500 dark:border-blue-500/20"
                      : "bg-green-100 text-green-700 border border-green-300 dark:bg-green-500/10 dark:text-green-500 dark:border-green-500/20"
                }`}>
                  {viewedIncident.status}
                </span>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default Table;
