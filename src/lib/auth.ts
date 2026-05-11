import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "../index";
import * as authSchema from "../../auth-schema";

export const auth = betterAuth({
  user: {
    additionalFields: {
      bannerImage: {
        type: "string", // ou o tipo que você definiu
        required: false,
      },
      phone: {
        type: "string", // ou o tipo que você definiu
        required: false,
      },
      age: {
        type: "number", // ou o tipo que você definiu
        required: false,
      },
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: { ...authSchema },
  }),
});
