import "server-only";
import { connectDb } from "./mongoose";
import { InquiryModel } from "./models";

export async function saveInquiry(input: { name: string; email: string; phone?: string; message: string }): Promise<void> {
  await connectDb();
  await InquiryModel.create(input);
}
