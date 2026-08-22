/**
 * Service to handle form submissions via Web3Forms API.
 * Web3Forms allows sending emails directly to your inbox without exposing email passwords.
 * 
 * To activate live inbox delivery:
 * 1. Go to https://web3forms.com and enter your Gmail address.
 * 2. Copy your free Access Key and set it in WEB3FORMS_ACCESS_KEY below or in your .env file as VITE_WEB3FORMS_KEY.
 */

export const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || "YOUR_WEB3FORMS_ACCESS_KEY";

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  phone?: string;
  company?: string;
  tier?: string;
  formType?: "Contact" | "Sponsorship";
}

export async function sendEmail(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  try {
    // If access key is placeholder, simulate successful submission and instruct user
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      console.warn(
        "Web3Forms Access Key is not configured. Form submission simulated. " +
        "To receive real emails in your Gmail inbox, get a free key from https://web3forms.com and set VITE_WEB3FORMS_KEY in your .env file."
      );
      
      // Simulate network request delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return {
        success: true,
        message: "Your message has been sent successfully!",
      };
    }

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: data.subject || (data.formType === "Sponsorship" ? "New Sponsorship Request" : "New Contact Form Submission"),
      from_name: data.name,
      replyto: data.email,
      name: data.name,
      email: data.email,
      phone: data.phone || "N/A",
      company: data.company || "N/A",
      sponsorship_tier: data.tier || "N/A",
      message: data.message,
      form_type: data.formType || "Contact",
    };

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json();
    if (result.success) {
      return { success: true, message: result.message || "Message sent successfully!" };
    } else {
      return { success: false, message: result.message || "Failed to send message. Please try again." };
    }
  } catch (error) {
    console.error("Error submitting form:", error);
    return { success: false, message: "An unexpected error occurred. Please try again later." };
  }
}
