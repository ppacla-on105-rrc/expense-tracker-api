import dotenv from "dotenv";
dotenv.config();

import { auth } from "../config/firebase";

const setAdminClaim = async (): Promise<void> => {
  const email = "admin@test.com";

  try {
    const user = await auth.getUserByEmail(email);

    await auth.setCustomUserClaims(user.uid, { role: "admin" });

    console.log(`Admin role set for ${email}`);
    process.exit(0);
  } catch (error) {
    console.error("Failed to set admin claim:", error);
    process.exit(1);
  }
};

setAdminClaim();