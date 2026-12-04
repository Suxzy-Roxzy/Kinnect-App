import React from 'react'
import { uploadProfilePicture } from '../actions/user';

export default async function FileUpload(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("key", file.name);
    
    const response = await uploadProfilePicture(formData);
    return response.data;
}

