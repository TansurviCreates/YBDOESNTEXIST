import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { storage, isFirebaseConfigured } from "./firebase";

export interface UploadResult {
  url: string;
  fileName: string;
  size: number;
}

export const uploadFile = async (
  file: File, 
  folder: string = 'uploads'
): Promise<UploadResult> => {
  if (!isFirebaseConfigured || !storage) {
    throw new Error('Firebase Storage is not configured');
  }

  try {
    // Create a unique filename with timestamp
    const timestamp = Date.now();
    const fileName = `${timestamp}_${file.name}`;
    const storageRef = ref(storage, `${folder}/${fileName}`);

    // Upload the file
    const snapshot = await uploadBytes(storageRef, file);
    
    // Get the download URL
    const downloadURL = await getDownloadURL(snapshot.ref);

    return {
      url: downloadURL,
      fileName: fileName,
      size: file.size
    };
  } catch (error: any) {
    console.error('File upload error:', error);
    throw new Error(`Failed to upload file: ${error.message}`);
  }
};

export const uploadPDF = async (file: File): Promise<UploadResult> => {
  if (file.type !== 'application/pdf') {
    throw new Error('Please select a PDF file');
  }
  
  if (file.size > 10 * 1024 * 1024) { // 10MB limit
    throw new Error('File size must be less than 10MB');
  }

  return uploadFile(file, 'pdfs');
};

export const uploadImage = async (file: File): Promise<UploadResult> => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Please select a valid image file (JPEG, PNG, GIF, WebP)');
  }
  
  if (file.size > 5 * 1024 * 1024) { // 5MB limit
    throw new Error('Image size must be less than 5MB');
  }

  return uploadFile(file, 'images');
};

export const deleteFile = async (fileName: string, folder: string = 'uploads'): Promise<void> => {
  if (!isFirebaseConfigured || !storage) {
    throw new Error('Firebase Storage is not configured');
  }

  try {
    const fileRef = ref(storage, `${folder}/${fileName}`);
    await deleteObject(fileRef);
  } catch (error: any) {
    console.error('File deletion error:', error);
    throw new Error(`Failed to delete file: ${error.message}`);
  }
};