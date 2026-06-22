import re

def update_file(path, replacements):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    for pattern, repl in replacements:
        content = re.sub(pattern, repl, content)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content)

# Table.jsx
update_file('c:/Users/hp/dashboard-web/src/components/Table.jsx', [
    (r'hover:bg-white dark:hover:bg-white/10 hover:border-slate-400 dark:hover:border-white/20',
     r'hover:bg-slate-50 dark:hover:bg-white/10 hover:border-slate-400 dark:hover:border-white/20 hover:shadow-md hover:-translate-y-0.5')
])

# EmergencyTable.jsx
update_file('c:/Users/hp/dashboard-web/src/components/EmergencyTable.jsx', [
    (r'className="hover:bg-white/50 dark:hover:bg-white/\[0\.03\] transition-all group"',
     r'className="hover:bg-slate-50 dark:hover:bg-white/[0.05] hover:shadow-md transition-all duration-300 group cursor-pointer"')
])

# Logs.jsx
update_file('c:/Users/hp/dashboard-web/src/pages/Logs.jsx', [
    (r'className="hover:bg-white/90 dark:hover:bg-white/\[0\.02\] transition-all group"',
     r'className="hover:bg-slate-50 dark:hover:bg-white/[0.05] hover:shadow-md transition-all duration-300 group cursor-pointer"'),
    (r'className="hover:bg-white dark:hover:bg-white/\[0\.02\] transition-all group"',
     r'className="hover:bg-slate-50 dark:hover:bg-white/[0.05] hover:shadow-md transition-all duration-300 group cursor-pointer"')
])

print('Done adding hovers!')
