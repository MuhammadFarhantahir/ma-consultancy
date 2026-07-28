// Shared return shape for form server actions used with useActionState.
export type FormState = { error?: string; ok?: boolean };

// Admin "create client + assign visa" — surfaces the one-time temp password.
export type ClientCreateState = {
  error?: string;
  ok?: boolean;
  existed?: boolean;
  tempPassword?: string;
  email?: string;
  clientName?: string;
  applicationId?: string;
};
