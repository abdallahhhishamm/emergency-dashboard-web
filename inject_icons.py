import os, re

files = [
    'c:/Users/hp/dashboard-web/src/components/Table.jsx',
    'c:/Users/hp/dashboard-web/src/components/EmergencyTable.jsx',
    'c:/Users/hp/dashboard-web/src/pages/Logs.jsx',
    'c:/Users/hp/dashboard-web/src/pages/Emergencies.jsx'
]

import_statement = 'import { CarIcon, MedicalBagIcon, SolidFireIcon } from "../components/CustomIcons";\n'
import_statement_components = 'import { CarIcon, MedicalBagIcon, SolidFireIcon } from "./CustomIcons";\n'

for file_path in files:
    if not os.path.exists(file_path):
        continue
    with open(file_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Add import
    if 'CustomIcons' not in content:
        if 'components/' in file_path:
            content = re.sub(r'import React(.*?);\n', r'import React\1;\n' + import_statement_components, content)
        else:
            content = re.sub(r'import React(.*?);\n', r'import React\1;\n' + import_statement, content)
            
    # Replace the icons in the functions
    content = content.replace('<ExclamationTriangleIcon className="w-5 h-5" />', '<CarIcon className="w-5 h-5" />')
    content = content.replace('<HeartIcon className="w-5 h-5" />', '<MedicalBagIcon className="w-5 h-5" />')
    content = content.replace('<FireIcon className="w-5 h-5" />', '<SolidFireIcon className="w-5 h-5" />')
    
    content = content.replace('<ExclamationTriangleIcon className="w-4 h-4" />', '<CarIcon className="w-4 h-4" />')
    content = content.replace('<HeartIcon className="w-4 h-4" />', '<MedicalBagIcon className="w-4 h-4" />')
    content = content.replace('<FireIcon className="w-4 h-4" />', '<SolidFireIcon className="w-4 h-4" />')
    
    content = content.replace('<ExclamationTriangleIcon className={iconClass} />', '<CarIcon className={iconClass} />')
    content = content.replace('<HeartIcon className={iconClass} />', '<MedicalBagIcon className={iconClass} />')
    content = content.replace('<FireIcon className={iconClass} />', '<SolidFireIcon className={iconClass} />')

    # Separator for Table.jsx
    if 'Table.jsx' in file_path:
        content = content.replace('className="space-y-3 overflow-y-auto max-h-[400px] pl-2 pr-2 custom-scroll"', 'className="space-y-4 overflow-y-auto max-h-[400px] pl-2 pr-2 custom-scroll divide-y divide-dashed divide-slate-300 dark:divide-white/10"')
    
    # Separator for Logs.jsx
    if 'Logs.jsx' in file_path:
        content = content.replace('className="divide-y divide-white/5"', 'className="divide-y divide-dashed divide-slate-300 dark:divide-white/10"')
        
    # Separator for EmergencyTable.jsx
    if 'EmergencyTable.jsx' in file_path:
        content = content.replace('className="divide-y divide-white/50 dark:divide-white/5"', 'className="divide-y divide-dashed divide-slate-300 dark:divide-white/10"')

    with open(file_path, 'w', encoding='utf-8') as f:
        f.write(content)
print('Done injecting icons and dividers!')
