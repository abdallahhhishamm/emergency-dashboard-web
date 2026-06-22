import os, re

files = [
    'src/pages/Emergencies.jsx',
    'src/pages/Logs.jsx',
    'src/pages/VerifiedIncidents.jsx',
    'src/pages/ResolvedIncidents.jsx',
    'src/pages/Fleet.jsx',
    'src/components/EmergencyTable.jsx',
    'src/components/Table.jsx'
]

bg_replacements = [
    (r'\bbg-white/70\b', r'bg-white/95'),
    (r'\bbg-white/90\b', r'bg-white'),
]

for file_path in files:
    full_path = os.path.join('c:/Users/hp/dashboard-web', file_path)
    if not os.path.exists(full_path):
        continue
    with open(full_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    for pattern, repl in bg_replacements:
        content = re.sub(pattern, repl, content)
        
    # Replace the badge colors in Logs.jsx and others
    content = content.replace('bg-cyan-600/10 text-cyan-400 border-cyan-500/20', 'bg-cyan-100 text-cyan-800 border-cyan-300 dark:bg-cyan-600/10 dark:text-cyan-400 dark:border-cyan-500/20')
    content = content.replace('bg-purple-600/10 text-purple-400 border-purple-500/20', 'bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-600/10 dark:text-purple-400 dark:border-purple-500/20')
    
    # Statuses
    content = content.replace('text-yellow-500 bg-yellow-500/10 border-yellow-500/20', 'bg-yellow-100 text-yellow-700 border-yellow-300 dark:bg-yellow-500/10 dark:text-yellow-500 dark:border-yellow-500/20')
    content = content.replace('text-green-400 bg-green-400/10 border-green-400/20', 'bg-green-100 text-green-700 border-green-300 dark:bg-green-400/10 dark:text-green-400 dark:border-green-400/20')
    content = content.replace('text-blue-400 bg-blue-400/10 border-blue-400/20', 'bg-blue-100 text-blue-700 border-blue-300 dark:bg-blue-400/10 dark:text-blue-400 dark:border-blue-400/20')
    
    # Text colors for status in detail boxes
    content = content.replace('text-yellow-500" : "text-green-400"', 'text-yellow-600 dark:text-yellow-500" : "text-green-600 dark:text-green-400"')
    
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)
print('Done!')
