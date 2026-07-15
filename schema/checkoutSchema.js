import { z } from "zod";
import { toTypedSchema } from "@vee-validate/zod";

export const useCheckoutSchema = (t) => {
  return toTypedSchema(
    z.object({
      first_name: z.string().min(3, { message: t("errors.first_name") }),
      last_name: z.string().min(3, { message: t("errors.last_name") }),
      email: z.string().email({ message: t("errors.email_invalid") }),
      phone: z
        .string()
        .min(9, { message: t("errors.phone_min") })
        .regex(/^[0-9+\-\s]+$/, { message: t("errors.phone_invalid") }),
      address: z.string().min(5, { message: t("errors.address") }),
      country: z.string().nonempty({ message: t("errors.country") }),
      city: z.string().nonempty({ message: t("errors.city") }),
    })
  );
};
