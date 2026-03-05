import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import FAQ from "@/lib/models/FAQ";

export async function GET() {
  try {
    await connectDB();
    const faqs = await FAQ.find({ published: true }).sort({ order: 1 });
    return NextResponse.json({ faqs }, { status: 200 });
  } catch (error) {
    console.error("FAQ fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch FAQs" }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const faq = await FAQ.create(body);
    return NextResponse.json({ faq }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create FAQ" }, { status: 500 });
  }
}
