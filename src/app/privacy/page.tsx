import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", description: "How SR Catering handles the information you share in an enquiry." };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="Template text. Have it reviewed and completed by SR Catering before launch.">
      <p>
        This page explains, in plain language, how information you share through this website is handled. It is a starting template
        and must be reviewed and completed by the business, including its legal entity details, before the site goes live.
      </p>
      <h2>What we collect</h2>
      <p>
        The enquiry form asks for your name, event type, date, guest count, venue, the dishes you like and any notes. When you message
        us on WhatsApp, we also see your WhatsApp number, which we use to reply to you.
      </p>
      <h2>How it is used</h2>
      <ul>
        <li>To contact you about your catering enquiry.</li>
        <li>To prepare a menu and quotation for your event.</li>
      </ul>
      <h2>How your enquiry reaches us</h2>
      <p>
        This website does not store your enquiry. When you submit the form, WhatsApp opens with your details written as a message to
        our number. It is sent only when you press send, and WhatsApp&apos;s own privacy policy applies to that message.
      </p>
      <h2>Your choices</h2>
      <p>You can ask us to correct or delete the details you have shared. Our phone numbers are on the contact page.</p>
    </LegalPage>
  );
}
