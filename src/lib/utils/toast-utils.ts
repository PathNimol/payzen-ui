import { toast } from "sonner";

type ToastType = "success" | "error";

export const useToastMessage = () => {
  const showToast = (
    message: string,
    {
      description,
      type = "success",
    }: { description?: string; type?: ToastType }
  ) => {
    const className =
      type === "success"
        ? "bg-green-600 text-white border-green-700"
        : "bg-red-600 text-white border-red-700";

    toast(message, {
      description,
      className,
      duration: 5000,
    });
  };

  return { showToast };
};
