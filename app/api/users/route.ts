import { NextResponse } from "next/server";

import { userSchema } from "@/schemas/user.schema";
import { validateRequest } from "@/lib/zodValidator";

export async function POST(req: Request) {
  const result = await validateRequest(req, userSchema);

  if (!result.success) {
    return result.response;
  }

  // If validation passes
  return NextResponse.json(
    {
      message: "User validated successfully",
      data: result.data,
    },
    { status: 200 }
  );
}
