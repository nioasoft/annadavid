import { Resend } from 'resend';

// Initialize Resend with the API key provided
const resend = new Resend('re_Teh5acBL_9q3YjXjHsRcw3hkDr9iVsKWU');

export async function sendContactEmail(formData: { name: string; email: string; phone: string; language: string; message: string }) {
  try {
    const { name, email, phone, language, message } = formData;

    const data = await resend.emails.send({
      from: 'onboarding@resend.dev', // Default Resend sender for testing
      to: ['anna.destiny113@slmails.com'], // Target email from user prompt
      subject: `New Contact Request from ${name}`,
      html: `
        <h1>New Contact Request</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Preferred Language:</strong> ${language}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    });

    return { success: true, data };
  } catch (error) {
    console.error('Failed to send email:', error);
    return { success: false, error };
  }
}
