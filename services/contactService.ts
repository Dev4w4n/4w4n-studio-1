export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}

export async function submitContactForm(
  formData: ContactFormData
): Promise<ContactResponse> {
  // Mock delay to simulate network request
  await new Promise((resolve) => setTimeout(resolve, 1000));

  console.log('Mock email sent:', formData);

  return {
    success: true,
    message: 'Message sent successfully (Mock)',
  };
}
