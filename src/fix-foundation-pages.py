#!/usr/bin/env python3
"""
Script para corrigir hierarquia de cores de texto nas páginas Foundation
"""

import re

def fix_text_hierarchy(content):
    """Substitui text-primary/secondary/tertiary pelos tokens corretos"""
    
    # Mapeamento de substituições
    replacements = [
        # Cores de texto
        (r'text-\[hsl\(var\(--text-primary\)\)\]', 'text-[hsl(var(--text-heading))]'),
        (r'text-\[hsl\(var\(--text-secondary\)\)\]', 'text-[hsl(var(--text-label))]'),
        (r'text-\[hsl\(var\(--text-tertiary\)\)\]', 'text-[hsl(var(--text-caption))]'),
        
        # Cores Tailwind não-sistema
        (r'text-green-600', 'text-[hsl(var(--quarks-success-500))]'),
        (r'text-red-600', 'text-[hsl(var(--text-error))]'),
    ]
    
    for old, new in replacements:
        content = re.sub(old, new, content)
    
    return content

# Arquivos a corrigir
files = [
    'foundation/ElevationPage.tsx',
    'foundation/IconsPage.tsx',
    'foundation/ResponsivePage.tsx'
]

for filepath in files:
    print(f'Processando {filepath}...')
    
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Aplicar correções
        fixed_content = fix_text_hierarchy(content)
        
        # Salvar
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(fixed_content)
        
        print(f'✅ {filepath} corrigido!')
        
    except Exception as e:
        print(f'❌ Erro em {filepath}: {e}')

print('\n✅ Correção concluída!')
