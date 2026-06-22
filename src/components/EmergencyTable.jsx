import React from "react";
import { CarCrashIcon, MedicalBagIcon, SolidFireIcon } from "./CustomIcons";
import {
  MapPinIcon,
  ClockIcon,
  CheckBadgeIcon,
  InformationCircleIcon
} from "@heroicons/react/24/outline";

const EmergencyTable = ({ data, activeFilter, searchTerm, onViewDetails, onVerify }) => {
  const filteredData = data.filter((inc) => {
    const incType = inc.type ? String(inc.type).toLowerCase() : "";
    const filterType = activeFilter ? String(activeFilter).toLowerCase() : "all";
    const matchesFilter = filterType === "all" || incType === filterType;
    
    const safeId = inc.id != null ? String(inc.id).toLowerCase() : "";
    const safeLocation = inc.location != null ? String(inc.location).toLowerCase() : "";
    const safeSearchTerm = searchTerm ? String(searchTerm).toLowerCase() : "";

    const matchesSearch =
      safeSearchTerm === "" ||
      safeId.includes(safeSearchTerm) ||
      safeLocation.includes(safeSearchTerm);

    return matchesFilter && matchesSearch;
  });

  const getRowStyles = (type) => {
    if (type === "Accident")
      return {
        icon: <CarCrashIcon className="w-5 h-5" />,
        color: "text-orange-600 dark:text-orange-400",
        bg: "bg-orange-100 dark:bg-orange-500/15",
        hoverBg: "hover:bg-orange-50 dark:hover:bg-orange-500/10",
        hoverBorder: "hover:border-l-4 hover:border-l-orange-500",
        rowGlow: "hover:shadow-[inset_4px_0_0_#f97316]"
      };
    if (type === "Fire")
      return {
        icon: <SolidFireIcon className="w-5 h-5" />,
        color: "text-red-600 dark:text-red-400",
        bg: "bg-red-100 dark:bg-red-500/15",
        hoverBg: "hover:bg-red-50 dark:hover:bg-red-500/10",
        hoverBorder: "hover:border-l-4 hover:border-l-red-500",
        rowGlow: "hover:shadow-[inset_4px_0_0_#ef4444]"
      };
    if (type === "Medical")
      return {
        icon: <MedicalBagIcon className="w-5 h-5" />,
        color: "text-blue-600 dark:text-blue-400",
        bg: "bg-blue-100 dark:bg-blue-500/15",
        hoverBg: "hover:bg-blue-50 dark:hover:bg-blue-500/10",
        hoverBorder: "hover:border-l-4 hover:border-l-blue-500",
        rowGlow: "hover:shadow-[inset_4px_0_0_#3b82f6]"
      };
    return {
      icon: <InformationCircleIcon className="w-5 h-5" />,
      color: "text-slate-600 dark:text-gray-400",
      bg: "bg-slate-100 dark:bg-white/10",
      hoverBg: "hover:bg-slate-50 dark:hover:bg-white/5",
      hoverBorder: "hover:border-l-4 hover:border-l-slate-400",
      rowGlow: "hover:shadow-[inset_4px_0_0_#94a3b8]"
    };
  };

  return (
    <div className="w-full overflow-x-auto font-sans">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-300 dark:border-white/10 bg-white/95 dark:bg-white/[0.02]">
            <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.4em] text-slate-800 dark:text-gray-400">
              Incident
            </th>
            <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.4em] text-slate-800 dark:text-gray-400 text-center">
              Source
            </th>
            <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.4em] text-slate-800 dark:text-gray-400">
              Location
            </th>
            <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.4em] text-slate-800 dark:text-gray-400">
              Time
            </th>
            <th className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.4em] text-slate-800 dark:text-gray-400 text-center">
              Status
            </th>
            <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.4em] text-slate-800 dark:text-gray-400 text-center">
              Action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dashed divide-slate-200 dark:divide-white/10">
          {filteredData.length > 0 ? (
            filteredData.map((row) => {
              const style = getRowStyles(row.type);
              return (
                <tr
                  key={row.id}
                  className={`${style.hoverBg} ${style.rowGlow} transition-all duration-200 cursor-pointer group`}
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-2.5 rounded-xl border border-gray-200 dark:border-white/5 ${style.bg} ${style.color} transition-transform duration-200 group-hover:scale-110`}
                      >
                        {style.icon}
                      </div>
                      <div>
                        <span className="text-red-500 font-mono text-[10px] font-black block tracking-widest">
                          {row.id}
                        </span>
                        <span className={`font-black text-base uppercase tracking-tighter ${style.color}`}>
                          {row.type}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex justify-center items-center">
                      <span className={`text-[9px] font-black px-3 py-1.5 rounded-full border tracking-widest uppercase text-center flex items-center justify-center min-w-[100px] ${
                        (row.source && row.source.toLowerCase().includes('citizen')) || !row.ai_confidence
                          ? "bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-600/10 dark:text-purple-400 dark:border-purple-500/20"
                          : "bg-cyan-100 text-cyan-800 border-cyan-300 dark:bg-cyan-600/10 dark:text-cyan-400 dark:border-cyan-500/20"
                      }`}>
                        {(row.source && row.source.toLowerCase().includes('citizen')) || !row.ai_confidence
                          ? "Citizen Report"
                          : "AI Camera"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6 text-slate-900 dark:text-gray-400 font-bold text-xs italic">
                    <div className="flex items-center gap-2">
                      <MapPinIcon className="w-3.5 h-3.5" /> {row.latitude ? `${row.latitude.toFixed(4)}, ${row.longitude.toFixed(4)}` : row.location}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2 text-slate-900 dark:text-gray-300 font-mono text-[11px] font-bold">
                      <ClockIcon className="w-3.5 h-3.5 text-green-500 animate-pulse" />{" "}
                      {row.created_at ? new Date(row.created_at).toLocaleTimeString() : row.time}
                    </div>
                  </td>
                  <td className="px-6 py-6 text-center">
                    <span
                      className={`px-4 py-1.5 rounded-full border text-[9px] font-black uppercase tracking-widest 
                      ${
                        row.status === "Responding" || row.status === "responding"
                          ? "bg-red-100 text-red-700 border-red-300 dark:bg-red-500/10 dark:text-red-500 dark:border-red-500/20 animate-pulse"
                          : row.status === "Pending" || row.status === "pending"
                            ? "bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-500/10 dark:text-yellow-500 dark:border-yellow-500/20"
                            : row.status === "verified"
                              ? "bg-amber-100 text-amber-700 border-amber-300 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20"
                              : "bg-green-100 text-green-700 border-green-300 dark:bg-green-400/10 dark:text-green-400 dark:border-green-400/20"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={() => onViewDetails(row)}
                        className={`min-w-[120px] px-5 py-2.5 rounded-xl text-[10px] font-black uppercase transition-all border
                          bg-white dark:bg-white/5 border-slate-300 dark:border-white/10 
                          text-slate-800 dark:text-white
                          hover:text-white hover:border-transparent
                          ${row.type === "Fire" ? "hover:bg-red-600" : row.type === "Medical" ? "hover:bg-blue-600" : "hover:bg-orange-600"}
                        `}
                      >
                        {row.status === "reported" || row.status === "unverified"
                          ? "Review"
                          : "View Details"}
                      </button>
                      {(row.status === "reported" || row.status === "unverified") && onVerify && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onVerify(row.id);
                          }}
                          className="p-2.5 bg-green-500/10 text-green-500 border border-green-500/20 rounded-xl hover:bg-green-500 hover:text-white transition-all"
                          title="Verify Incident"
                        >
                          <CheckBadgeIcon className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan="6"
                className="py-20 text-center text-slate-900 dark:text-gray-300 font-black uppercase tracking-widest italic text-sm"
              >
                No Results Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EmergencyTable;
