#!/bin/bash
# Script para substituir rounded-lg por rounded-md em massa
# Uso: bash apply-rounded-md.sh

echo "🔧 Padronização de Cantos Arredondados: rounded-lg → rounded-md"
echo "================================================================="

# Contador
count=0

# Lista de arquivos a processar (excluindo DSPageEditor.tsx)
files=$(find foundation components-docs patterns specimens shared components -name "*.tsx" ! -name "DSPageEditor.tsx" 2>/dev/null)

for file in $files; do
    # Conta ocorrências antes
    before=$(grep -c "rounded-lg" "$file" 2>/dev/null || echo "0")
    
    if [ "$before" -gt 0 ]; then
        # Faz a substituição
        sed -i 's/rounded-lg/rounded-md/g' "$file"
        
        # Confirma substituição
        after=$(grep -c "rounded-lg" "$file" 2>/dev/null || echo "0")
        replaced=$((before - after))
        
        echo "✅ $file: $replaced substituições"
        count=$((count + replaced))
    fi
done

echo "================================================================="
echo "✨ Concluído! Total de substituições: $count"
echo "📐 Novo padrão: 4px (rounded-md) em todos os componentes"
