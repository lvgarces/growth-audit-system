import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validations";
import { supabase } from "@/lib/supabase";
import { sendLeadToN8n } from "@/lib/webhook";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const parsedData = leadSchema.safeParse(body);

    if (!parsedData.success) {
      return NextResponse.json(
        {
          success: false,
          message:
            "We couldn’t submit your audit request yet. A few fields need your attention—check the messages below, fix them, and try again.",
          errors: parsedData.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, workEmail, company, websiteUrl, goal } = parsedData.data;

    const { data, error } = await supabase
      .from("leads")
      .insert([
        {
          name,
          work_email: workEmail,
          company,
          website_url: websiteUrl,
          goal,
        },
      ])
      .select()
      .single();

    if (error) {
      console.error("Supabase insert error:", error);

      return NextResponse.json(
        {
          success: false,
          message:
            "We couldn’t save your audit request just now. Please try again in a few minutes. If it keeps happening, refresh the page or check your connection.",
        },
        { status: 500 }
      );
    }

    try {
      await sendLeadToN8n({
        name,
        workEmail,
        company,
        websiteUrl,
        goal,
      });
    } catch (webhookError) {
      console.error("n8n webhook error:", webhookError);
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thanks—your free growth audit request is in. I’ll review what you shared and follow up at your work email soon.",
        data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing lead:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "We couldn’t send your request right now. Please wait a moment and try again. If it keeps happening, refresh the page or check your connection.",
      },
      { status: 500 }
    );
  }
}
