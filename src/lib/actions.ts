
'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getAdminDb } from './firebase-admin';


const contactFormSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
  category: z.string(),
});

export type FormState = {
  message: string;
  success: boolean;
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
    category?: string[];
  };
};

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
    category: formData.get('category'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please correct the errors below.',
      success: false,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  const firestore = getAdminDb();
  if (!firestore) {
    return {
      message: 'Server error: Could not connect to the database. Please try again later.',
      success: false,
    };
  }

  try {
    await addDoc(collection(firestore, 'inquiries'), {
      ...validatedFields.data,
      receivedAt: serverTimestamp(),
      status: 'New',
    });
    
    revalidatePath('/admin-418EPX200/inquiries');
    
    return {
      message: 'Thank you for your message! I will get back to you soon.',
      success: true,
    };
  } catch (error) {
    console.error('Error submitting form:', error);
    return {
      message: 'An unexpected error occurred. Please try again later.',
      success: false,
    };
  }
}
