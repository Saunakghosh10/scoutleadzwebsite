'use client';

import { useState, useRef } from 'react';
import { Icon } from "@iconify/react";
import Image from 'next/image';

interface LogoUploadProps {
  onNext: () => void;
  onSkip: () => void;
}

export default function LogoUpload({ onNext, onSkip }: LogoUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      
      // Create a preview URL
      const fileReader = new FileReader();
      fileReader.onload = () => {
        setPreviewUrl(fileReader.result as string);
      };
      fileReader.readAsDataURL(file);
    }
  };
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      
      // Create a preview URL
      const fileReader = new FileReader();
      fileReader.onload = () => {
        setPreviewUrl(fileReader.result as string);
      };
      fileReader.readAsDataURL(file);
    }
  };
  
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically upload the file to your server
    onNext();
  };
  
  return (
    <div className="bg-white rounded-lg p-6 w-full">
      <div className="flex justify-center mb-6">
        <Image 
          src="/assets/scoutleadzcta.png" 
          alt="Scoutleadz" 
          width={48} 
          height={48}
          className="object-contain"
        />
      </div>
      
      <h1 className="text-2xl font-bold text-center mb-6">Upload business logo</h1>
      
      {/* Progress bar */}
      <div className="mb-8">
        <p className="text-sm text-gray-600 mb-2">Add logo</p>
        <div className="w-full bg-gray-100 h-2 rounded-full">
          <div className="bg-blue-500 h-2 rounded-full w-5/6"></div>
        </div>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="mb-8">
          <p className="text-sm font-medium text-gray-700 mb-2">
            Design Profile to add logo (optional)
          </p>
          
          {/* File upload area */}
          <div 
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 bg-gray-50 flex flex-col items-center justify-center cursor-pointer"
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            {previewUrl ? (
              <div className="flex flex-col items-center">
                <Image 
                  src={previewUrl} 
                  alt="Logo preview" 
                  width={100} 
                  height={100} 
                  className="object-contain mb-4"
                />
                <p className="text-sm text-gray-600">Click to change</p>
              </div>
            ) : (
              <>
                <Icon icon="mdi:cloud-upload-outline" className="text-gray-400 mb-4" width={40} height={40} />
                <p className="text-gray-500 text-center mb-2">Drag and Drop here</p>
                <button 
                  type="button"
                  className="px-4 py-2 bg-[#0a1930] text-white text-sm rounded-md hover:bg-blue-900"
                >
                  Select file
                </button>
              </>
            )}
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
          </div>
        </div>
        
        <div className="flex flex-col gap-3">
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors"
          >
            Next
          </button>
          
          <button
            type="button"
            onClick={onSkip}
            className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Skip
          </button>
        </div>
      </form>
    </div>
  );
}