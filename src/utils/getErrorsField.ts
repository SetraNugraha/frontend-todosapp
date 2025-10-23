export interface hasError {
  field: string | null;
  message: string | null;
}

export const getErrorField = (field: string, hasError?: hasError[]) => {
  if (hasError) {
    return hasError?.find((err) => err?.field === field);
  }
};
