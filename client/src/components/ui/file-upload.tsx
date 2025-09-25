import React, { useRef, useState } from 'react';
import { Upload, File, Loader2 } from 'lucide-react';
import { Button } from './button';
import { useToast } from '@/hooks/use-toast';
import { uploadPDF, uploadImage, type UploadResult } from '@/lib/fileUpload';

interface FileUploadProps {
  onUpload: (result: UploadResult) => void;
  accept?: string;
  maxSize?: number;
  type?: 'pdf' | 'image' | 'any';
  className?: string;
  children?: React.ReactNode;
}

export const FileUpload: React.FC<FileUploadProps> = ({
  onUpload,
  accept = '*',
  maxSize = 10 * 1024 * 1024, // 10MB default
  type = 'any',
  className = '',
  children
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (file: File) => {
    if (file.size > maxSize) {
      toast({
        title: 'File too large',
        description: `File must be smaller than ${Math.round(maxSize / 1024 / 1024)}MB`,
        variant: 'destructive'
      });
      return;
    }

    setIsUploading(true);
    try {
      let result: UploadResult;
      
      if (type === 'pdf') {
        result = await uploadPDF(file);
      } else if (type === 'image') {
        result = await uploadImage(file);
      } else {
        // Generic upload
        const { uploadFile } = await import('@/lib/fileUpload');
        result = await uploadFile(file);
      }
      
      onUpload(result);
      toast({
        title: 'Upload successful',
        description: `${file.name} has been uploaded successfully.`,
      });
    } catch (error: any) {
      toast({
        title: 'Upload failed',
        description: error.message || 'Failed to upload file',
        variant: 'destructive'
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  if (children) {
    return (
      <div onClick={handleClick} className={`cursor-pointer ${className}`}>
        {children}
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
          disabled={isUploading}
        />
      </div>
    );
  }

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
        dragOver
          ? 'border-primary bg-primary/5'
          : 'border-gray-300 hover:border-gray-400'
      } ${className}`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
        disabled={isUploading}
      />
      
      {isUploading ? (
        <div className="flex flex-col items-center">
          <Loader2 className="w-12 h-12 text-muted-foreground animate-spin mb-2" />
          <p className="text-sm text-muted-foreground">Uploading...</p>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          {type === 'pdf' ? (
            <File className="w-12 h-12 text-muted-foreground mb-2" />
          ) : (
            <Upload className="w-12 h-12 text-muted-foreground mb-2" />
          )}
          <p className="text-sm font-medium mb-1">
            Drop files here or click to browse
          </p>
          <p className="text-xs text-muted-foreground mb-4">
            {type === 'pdf' && 'PDF files only, '}
            {type === 'image' && 'Image files only, '}
            Max {Math.round(maxSize / 1024 / 1024)}MB
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClick}
            disabled={isUploading}
          >
            <Upload className="w-4 h-4 mr-2" />
            Choose File
          </Button>
        </div>
      )}
    </div>
  );
};