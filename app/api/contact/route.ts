import nodemailer from "nodemailer";

/**
 * The contact form: a message to Emmanuel by Gmail.
 *
 * Until 2026-12-10 this was the "get free report" form and handed every ask
 * to the portal, which built a report and emailed it to whoever typed in. The
 * free audit lives behind a free portal account now (components/signup.ts).
 */

function isNonEmpty(v: unknown) {
  return typeof v === "string" && v.trim().length > 0;
}

/** Mail the message to Emmanuel. */
async function mailEmmanuel(info: {
  name: string;
  contact: string;
  message: string;
  placeId: string;
}): Promise<boolean> {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  const to = process.env.CONTACT_TO_EMAIL || user;

  if (!user || !pass) return false;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Queso Ventures Website" <${user}>`,
      to,
      replyTo: info.contact.includes("@") ? info.contact : undefined,
      subject: `Website message: ${info.name}`,
      text: [
        `Business: ${info.name}`,
        `Contact: ${info.contact}`,
        ...(info.placeId
          ? [
              `Place ID: ${info.placeId}`,
              `Profile: https://www.google.com/maps/place/?q=place_id:${info.placeId}`,
            ]
          : []),
        "",
        info.message || "(no message left)",
      ].join("\n"),
    });
    return true;
  } catch (err) {
    console.error("Fallback mail failed", err);
    return false;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // `name` is the business name on its own now. The picker keeps the joined
    // "name, address" label in the visible field and submits the two apart, so
    // nothing downstream has to work out where one ends and the other starts.
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const businessAddress =
      typeof body?.businessAddress === "string" ? body.businessAddress.trim() : "";
    const contact = typeof body?.contact === "string" ? body.contact.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    // Set when they picked their business off the Google dropdown rather than
    // typing it. Worth carrying: the Business Profile, rating, review count and
    // category all hang off this, which is most of the report already.
    const placeId = typeof body?.placeId === "string" ? body.placeId.trim() : "";
    // Which page they were reading when they asked. Not required, and only
    // ever used to say where a lead came from.
    const sourcePage = typeof body?.sourcePage === "string" ? body.sourcePage.trim() : "";
    // Honeypot. Never rendered to a human, so any value means a bot.
    const website = typeof body?.website === "string" ? body.website.trim() : "";

    // honeypot triggered
    if (website) {
      return Response.json({ ok: true }, { status: 200 });
    }

    // The message is optional now. Requiring a paragraph before anyone could
    // ask for a preview was the single biggest piece of friction on the site.
    if (!isNonEmpty(name) || !isNonEmpty(contact)) {
      return Response.json({ error: "Missing required fields." }, { status: 400 });
    }

    // One required field fewer means one less thing a naive bot has to get
    // right, so check the contact actually looks reachable. Deliberately
    // loose: it rejects junk, not unusual formatting.
    const looksEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact);
    const looksPhone = (contact.match(/\d/g) || []).length >= 10;
    if (!looksEmail && !looksPhone) {
      return Response.json(
        { error: "Add an email or a phone number so I can reply." },
        { status: 400 }
      );
    }

    // A message to Emmanuel, and nothing else (2026-12-10). This form used to
    // hand every ask to the portal, which built and emailed a free report to
    // whoever filled it in; in practice that was vendors pitching. The free
    // audit now lives behind a free account on the portal (/signup), where the
    // business is picked off Google and the email is confirmed first.
    if (!(await mailEmmanuel({ name, contact, message, placeId }))) {
      return Response.json(
        { error: "Could not send that. Give me a call instead and I'll sort it out." },
        { status: 500 }
      );
    }

    return Response.json({ ok: true, acknowledged: false }, { status: 200 });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}
