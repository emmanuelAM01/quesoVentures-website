import nodemailer from "nodemailer";

/**
 * The Queso Cohort waitlist: one email to Emmanuel per person, resume
 * attached. Same Gmail account as the contact form (app/api/contact).
 */

const MAX_RESUME_BYTES = 4 * 1024 * 1024;
const RESUME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim().slice(0, 300) : "");

export async function POST(req: Request) {
  let data: FormData;
  try {
    data = await req.formData();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot. Never rendered to a person, so any value means a bot.
  if (text(data.get("website"))) return Response.json({ ok: true });

  const name = text(data.get("name"));
  const school = text(data.get("school"));
  const email = text(data.get("email"));
  const phone = text(data.get("phone"));
  const resume = data.get("resume");

  if (!name || !school || !email) {
    return Response.json({ error: "Add your name, school and email." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return Response.json({ error: "That email does not look right." }, { status: 400 });
  }
  if (!(resume instanceof File) || resume.size === 0) {
    return Response.json({ error: "Add your resume." }, { status: 400 });
  }
  if (resume.size > MAX_RESUME_BYTES) {
    return Response.json({ error: "That file is over 4 MB. Try a PDF." }, { status: 400 });
  }
  if (resume.type && !RESUME_TYPES.has(resume.type)) {
    return Response.json({ error: "Send it as a PDF or a Word file." }, { status: 400 });
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL || user;
  if (!user || !pass) {
    return Response.json({ error: "That did not go through. Try again in a minute." }, { status: 500 });
  }

  try {
    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user, pass } });
    await transporter.sendMail({
      from: `"Queso Ventures Website" <${user}>`,
      to,
      replyTo: email,
      subject: `Queso Cohort waitlist: ${name}`,
      text: [`Name: ${name}`, `School: ${school}`, `Email: ${email}`, `Phone: ${phone || "(none)"}`].join("\n"),
      attachments: [
        {
          filename: resume.name || "resume.pdf",
          content: Buffer.from(await resume.arrayBuffer()),
          contentType: resume.type || undefined,
        },
      ],
    });
  } catch (err) {
    console.error("[cohort] mail failed", err);
    return Response.json({ error: "That did not go through. Try again in a minute." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
