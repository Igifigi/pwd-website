export type FormState = {
  status: "idle" | "success" | "not_configured" | "error" | "invalid";
  fieldErrors?: Record<string, string>;
};

export const initialFormState: FormState = { status: "idle" };
