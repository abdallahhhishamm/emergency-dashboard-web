import re, os

files = [
    'src/pages/VerifiedIncidents.jsx',
    'src/pages/ResolvedIncidents.jsx',
    'src/pages/Fleet.jsx',
    'src/components/LiveMap.jsx'
]

import_statement_components = 'import { CarIcon, MedicalBagIcon, SolidFireIcon } from "./CustomIcons";\n'
import_statement_pages = 'import { CarIcon, MedicalBagIcon, SolidFireIcon } from "../components/CustomIcons";\n'

for file_path in files:
    full_path = os.path.join('c:/Users/hp/dashboard-web', file_path)
    if not os.path.exists(full_path):
        continue
    with open(full_path, 'r', encoding='utf-8') as f:
        content = f.read()

    # Add import
    if 'CustomIcons' not in content:
        if 'components/' in file_path:
            content = re.sub(r'import React(.*?);\n', r'import React\1;\n' + import_statement_components, content)
        else:
            content = re.sub(r'import React(.*?);\n', r'import React\1;\n' + import_statement_pages, content)
            
    # Replace icons
    content = content.replace('<TruckIcon', '<CarIcon')
    content = content.replace('<LifebuoyIcon', '<MedicalBagIcon')
    content = content.replace('<FireIcon', '<SolidFireIcon')
    
    with open(full_path, 'w', encoding='utf-8') as f:
        f.write(content)

print('Done updating all remaining files!')
