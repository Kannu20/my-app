import { ZodSchema } from "zod";
import { NextResponse } from "next/server";

export async function validateRequest(
  req: Request,
  schema: ZodSchema
) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return {
        success: false,
        response: NextResponse.json(
          {
            errors: parsed.error.flatten().fieldErrors,
          },
          { status: 400 }
        ),
      };
    }

    return {
      success: true,
      data: parsed.data,
    };
  } catch {
    return {
      success: false,
      response: NextResponse.json(
        { message: "Invalid JSON body" },
        { status: 400 }
      ),
    };
  }
}
