#!/usr/bin/env python3
import sys
import re

def process_file(filepath):
    """Substitui rounded-lg por rounded-md em um arquivo"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Conta ocorrências antes
        before_count = content.count('rounded-lg')
        
        # Faz a substituição
        new_content = content.replace('rounded-lg', 'rounded-md')
        
        # Conta depois
        after_count = new_content.count('rounded-lg')
        
        # Escreve de volta
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        
        replaced = before_count - after_count
        print(f"✅ {filepath}: {replaced} substituições")
        return replaced
    
    except Exception as e:
        print(f"❌ Erro em {filepath}: {e}")
        return 0

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Uso: python3 process-single-file.py <arquivo>")
        sys.exit(1)
    
    total = process_file(sys.argv[1])
    print(f"\n✨ Total: {total} substituições")
