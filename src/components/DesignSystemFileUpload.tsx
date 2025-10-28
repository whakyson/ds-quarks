import { useState, useRef, DragEvent, ChangeEvent } from "react";
import { Upload, X, File, Image as ImageIcon, FileText, Download } from "lucide-react";

interface UploadedFile {
  id: string;
  file: File;
  preview?: string;
  progress?: number;
  error?: string;
}

interface DesignSystemFileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // em MB
  maxFiles?: number;
  disabled?: boolean;
  onFilesSelected?: (files: File[]) => void;
  onFileRemove?: (fileId: string) => void;
  variant?: "dropzone" | "button" | "compact";
  showPreview?: boolean;
}

export function DesignSystemFileUpload({
  accept = "*",
  multiple = false,
  maxSize = 10,
  maxFiles = 5,
  disabled = false,
  onFilesSelected,
  onFileRemove,
  variant = "dropzone",
  showPreview = true,
}: DesignSystemFileUploadProps) {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  const validateFile = (file: File): string | null => {
    // Valida tamanho
    if (file.size > maxSize * 1024 * 1024) {
      return `Arquivo muito grande. Máximo: ${maxSize}MB`;
    }

    // Valida tipo se accept foi especificado
    if (accept !== "*") {
      const acceptedTypes = accept.split(",").map(type => type.trim());
      const fileExtension = "." + file.name.split(".").pop()?.toLowerCase();
      const fileType = file.type;

      const isAccepted = acceptedTypes.some(type => {
        if (type.startsWith(".")) {
          return fileExtension === type.toLowerCase();
        }
        return fileType.match(type.replace("*", ".*"));
      });

      if (!isAccepted) {
        return `Tipo de arquivo não aceito`;
      }
    }

    return null;
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || disabled) return;

    const newFiles: UploadedFile[] = [];
    const fileArray = Array.from(files);

    // Valida quantidade
    if (uploadedFiles.length + fileArray.length > maxFiles) {
      alert(`Máximo de ${maxFiles} arquivos permitidos`);
      return;
    }

    fileArray.forEach(file => {
      const error = validateFile(file);

      const uploadedFile: UploadedFile = {
        id: Math.random().toString(36).substr(2, 9),
        file,
        error: error || undefined,
      };

      // Gera preview para imagens
      if (file.type.startsWith("image/") && showPreview && !error) {
        const reader = new FileReader();
        reader.onloadend = () => {
          uploadedFile.preview = reader.result as string;
          setUploadedFiles(prev => 
            prev.map(f => f.id === uploadedFile.id ? uploadedFile : f)
          );
        };
        reader.readAsDataURL(file);
      }

      newFiles.push(uploadedFile);
    });

    setUploadedFiles(prev => [...prev, ...newFiles]);

    // Callback
    if (onFilesSelected) {
      const validFiles = newFiles.filter(f => !f.error).map(f => f.file);
      onFilesSelected(validFiles);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  const removeFile = (fileId: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
    if (onFileRemove) onFileRemove(fileId);
  };

  const getFileIcon = (file: File) => {
    if (file.type.startsWith("image/")) return <ImageIcon className="w-5 h-5" />;
    if (file.type.includes("pdf")) return <FileText className="w-5 h-5" />;
    return <File className="w-5 h-5" />;
  };

  // Variant: Button
  if (variant === "button") {
    return (
      <div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleInputChange}
          className="hidden"
          disabled={disabled}
        />
        <button
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          className="
            px-6 py-2.5 rounded-full
            bg-[hsl(var(--action-primary))] hover:bg-[hsl(var(--action-primary-hover))]
            text-[hsl(var(--text-on-primary))]
            transition-colors
            disabled:opacity-50
            disabled:cursor-not-allowed
            font-medium
            flex items-center gap-2
          "
        >
          <Upload className="w-4 h-4" />
          Selecionar Arquivo{multiple ? "s" : ""}
        </button>

        {uploadedFiles.length > 0 && (
          <div className="mt-4 space-y-2">
            {uploadedFiles.map(file => (
              <FileItem key={file.id} file={file} onRemove={removeFile} showPreview={showPreview} />
            ))}
          </div>
        )}
      </div>
    );
  }

  // Variant: Compact
  if (variant === "compact") {
    return (
      <div>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleInputChange}
          className="hidden"
          disabled={disabled}
        />
        <button
          onClick={() => inputRef.current?.click()}
          disabled={disabled}
          className="
            px-4 py-2 rounded-md
            border border-[hsl(var(--border-default))]
            hover:bg-[hsl(var(--background-secondary))]
            text-[hsl(var(--text-emphasis))]
            transition-colors
            disabled:opacity-50
            text-sm
            flex items-center gap-2
          "
        >
          <Upload className="w-4 h-4" />
          Upload
        </button>
      </div>
    );
  }

  // Variant: Dropzone (default)
  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleInputChange}
        className="hidden"
        disabled={disabled}
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && inputRef.current?.click()}
        className={`
          border-2 border-dashed rounded-md
          p-8 text-center
          transition-all
          cursor-pointer
          ${isDragging
            ? "border-[hsl(var(--action-primary))] bg-[hsl(var(--quarks-orange-50))] dark:bg-orange-950/20"
            : "border-[hsl(var(--border-default))] hover:border-[hsl(var(--border-hover))]"
          }
          ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        `}
      >
        <div className="flex flex-col items-center gap-3">
          <div className={`
            w-12 h-12 rounded-full 
            ${isDragging ? "bg-[hsl(var(--action-primary))]" : "bg-[hsl(var(--background-secondary))]"}
            flex items-center justify-center
            transition-colors
          `}>
            <Upload className={`w-6 h-6 ${isDragging ? "text-[hsl(var(--text-on-primary))]" : "text-[hsl(var(--text-label))]"}`} />
          </div>

          <div>
            <p className="text-[hsl(var(--text-emphasis))] font-medium mb-1">
              {isDragging ? "Solte os arquivos aqui" : "Arraste arquivos ou clique para selecionar"}
            </p>
            <p className="text-sm text-[hsl(var(--text-label))]">
              {accept !== "*" ? `Aceita: ${accept}` : "Todos os formatos"}
              {" • "}
              Máx: {maxSize}MB
            </p>
          </div>
        </div>
      </div>

      {/* Lista de Arquivos */}
      {uploadedFiles.length > 0 && (
        <div className="mt-4 space-y-2">
          {uploadedFiles.map(file => (
            <FileItem key={file.id} file={file} onRemove={removeFile} showPreview={showPreview} />
          ))}
        </div>
      )}
    </div>
  );
}

// Componente de item de arquivo
function FileItem({ 
  file, 
  onRemove, 
  showPreview 
}: { 
  file: UploadedFile; 
  onRemove: (id: string) => void;
  showPreview: boolean;
}) {
  const getFileIcon = (f: File) => {
    if (f.type.startsWith("image/")) return <ImageIcon className="w-5 h-5" />;
    if (f.type.includes("pdf")) return <FileText className="w-5 h-5" />;
    return <File className="w-5 h-5" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + " " + sizes[i];
  };

  return (
    <div className={`
      flex items-center gap-3
      p-3 rounded-md
      border border-[hsl(var(--border-default))]
      ${file.error ? "bg-[hsl(var(--quarks-error-50))] border-[hsl(var(--quarks-error-500))]" : "bg-[hsl(var(--background-primary))]"}
    `}>
      {/* Preview/Icon */}
      {showPreview && file.preview ? (
        <img src={file.preview} alt={file.file.name} className="w-12 h-12 object-cover rounded-md" />
      ) : (
        <div className="w-12 h-12 rounded-md bg-[hsl(var(--background-secondary))] flex items-center justify-center text-[hsl(var(--text-label))]">
          {getFileIcon(file.file)}
        </div>
      )}

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm text-[hsl(var(--text-body))] truncate">
          {file.file.name}
        </p>
        <p className="text-xs text-[hsl(var(--text-muted))]">
          {file.error || formatFileSize(file.file.size)}
        </p>
      </div>

      {/* Remove Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove(file.id);
        }}
        className="p-2 rounded-md hover:bg-[hsl(var(--background-secondary))] text-[hsl(var(--text-label))] hover:text-[hsl(var(--text-error))] transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}




