#!/usr/bin/env python3
"""
Script automatizado para padronizar cantos arredondados de 8px (rounded-lg) para 4px (rounded-md)
em todo o Design System QUARKS +Energia.

Uso: python3 fix-rounded-corners.py
"""

import os
import re
from pathlib import Path

# Diretórios e arquivos a processar
DIRECTORIES = [
    'foundation',
    'components-docs',
    'patterns',
    'specimens',
    'shared',
    'components'
]

# Arquivos a ignorar
IGNORE_FILES = {
    'DSPageEditor.tsx',  # Contém documentação em string literal
}

# Padrão de substituição
PATTERN = r'\brounded-lg\b'
REPLACEMENT = 'rounded-md'

def process_file(filepath):
    """Processa um arquivo TSX substituindo rounded-lg por rounded-md"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Conta ocorrências antes
        occurrences_before = len(re.findall(PATTERN, content))
        
        if occurrences_before == 0:
            return 0
        
        # Faz a substituição
        new_content = re.sub(PATTERN, REPLACEMENT, content)
        
        # Salva o arquivo
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        
        print(f"✅ {filepath}: {occurrences_before} substituições")
        return occurrences_before
        
    except Exception as e:
        print(f"❌ Erro processando {filepath}: {e}")
        return 0

def main():
    """Função principal"""
    print("🔧 Padronização de Cantos Arredondados: rounded-lg → rounded-md")
    print("=" * 70)
    
    total_files = 0
    total_replacements = 0
    
    for directory in DIRECTORIES:
        if not os.path.exists(directory):
            print(f"⚠️  Diretório não encontrado: {directory}")
            continue
        
        # Processa todos os arquivos .tsx no diretório
        for filepath in Path(directory).rglob('*.tsx'):
            # Ignora arquivos específicos
            if filepath.name in IGNORE_FILES:
                print(f"⏭️  Ignorando: {filepath}")
                continue
            
            replacements = process_file(filepath)
            if replacements > 0:
                total_files += 1
                total_replacements += replacements
    
    print("=" * 70)
    print(f"✨ Concluído!")
    print(f"📁 Arquivos processados: {total_files}")
    print(f"🔄 Total de substituições: {total_replacements}")
    print(f"📐 Novo padrão: 4px (rounded-md) em todos os componentes")

if __name__ == '__main__':
    main()
