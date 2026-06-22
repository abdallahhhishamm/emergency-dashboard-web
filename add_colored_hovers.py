import re

def process_file(file_path, replacements):
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()
    for pattern, repl in replacements:
        content = re.sub(pattern, repl, content, flags=re.DOTALL)
    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)

# Table.jsx
process_file('c:/Users/hp/dashboard-web/src/components/Table.jsx', [
    (r'activeBg: "bg-red-600 text-white"\s*\}', r'activeBg: "bg-red-600 text-white", hoverBg: "hover:bg-red-50" }'),
    (r'activeBg: "bg-orange-600 text-white"\s*\}', r'activeBg: "bg-orange-600 text-white", hoverBg: "hover:bg-orange-50" }'),
    (r'activeBg: "bg-blue-600 text-white"\s*\}', r'activeBg: "bg-blue-600 text-white", hoverBg: "hover:bg-blue-50" }'),
    (r'activeBg: "bg-slate-600 text-white"\s*\}', r'activeBg: "bg-slate-600 text-white", hoverBg: "hover:bg-slate-50" }'),
    (r'hover:bg-slate-50 dark:hover:bg-white/10 hover:border-slate-400 dark:hover:border-white/20 hover:shadow-md hover:-translate-y-0.5', r'${iconData.hoverBg} dark:hover:bg-white/10 hover:border-slate-400 dark:hover:border-white/20 hover:shadow-md hover:-translate-y-0.5')
])

# EmergencyTable.jsx
process_file('c:/Users/hp/dashboard-web/src/components/EmergencyTable.jsx', [
    (r'bg: "bg-orange-100 dark:bg-orange-500/10"\s*\}', r'bg: "bg-orange-100 dark:bg-orange-500/10", hoverBg: "hover:bg-orange-50" }'),
    (r'bg: "bg-red-100 dark:bg-red-500/10"\s*\}', r'bg: "bg-red-100 dark:bg-red-500/10", hoverBg: "hover:bg-red-50" }'),
    (r'bg: "bg-blue-100 dark:bg-blue-500/10"\s*\}', r'bg: "bg-blue-100 dark:bg-blue-500/10", hoverBg: "hover:bg-blue-50" }'),
    (r'bg: "bg-slate-100 dark:bg-white/10"\s*\}', r'bg: "bg-slate-100 dark:bg-white/10", hoverBg: "hover:bg-slate-50" }'),
    (r'className="hover:bg-slate-50 dark:hover:bg-white/\[0.05\] hover:shadow-md transition-all duration-300 group cursor-pointer"', r'className="${style.hoverBg} dark:hover:bg-white/[0.05] hover:shadow-md transition-all duration-300 group cursor-pointer"')
])

# Logs.jsx
process_file('c:/Users/hp/dashboard-web/src/pages/Logs.jsx', [
    (r'border: "border-orange-300 dark:border-orange-500/20"\s*\}', r'border: "border-orange-300 dark:border-orange-500/20", hoverBg: "hover:bg-orange-50" }'),
    (r'border: "border-red-300 dark:border-red-500/20"\s*\}', r'border: "border-red-300 dark:border-red-500/20", hoverBg: "hover:bg-red-50" }'),
    (r'border: "border-blue-300 dark:border-blue-500/20"\s*\}', r'border: "border-blue-300 dark:border-blue-500/20", hoverBg: "hover:bg-blue-50" }'),
    (r'border: "border-slate-300 dark:border-gray-400/20"\s*\}', r'border: "border-slate-300 dark:border-gray-400/20", hoverBg: "hover:bg-slate-50" }'),
    (r'className="hover:bg-slate-50 dark:hover:bg-white/\[0.05\] hover:shadow-md transition-all duration-300 group cursor-pointer"', r'className="${style.hoverBg} dark:hover:bg-white/[0.05] hover:shadow-md transition-all duration-300 group cursor-pointer"')
])

print('Done colored hovers!')
