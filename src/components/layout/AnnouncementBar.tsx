import { Phone } from "lucide-react";
import { WhatsAppInfoLink } from "@/components/enquiry/WhatsAppInfoLink";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/config/site";

/** Top strip: phone numbers, WhatsApp and Instagram on one line, with the announcement beside them where there is room. */
export function AnnouncementBar() {
  const { contact, social } = siteConfig;
  return (
    <div className="bg-maroon-deep text-ivory" data-on-dark>
      <div className="container-page flex items-center justify-center gap-x-6 text-xs max-[350px]:text-[0.6875rem] sm:text-[0.8125rem] lg:justify-between">
        <p className="hidden tracking-[0.06em] lg:block">
          <span aria-hidden="true" className="mr-2 text-gold">◆</span>
          {siteConfig.announcement}
        </p>
        <ul className="flex w-full items-center justify-between sm:w-auto sm:gap-x-6">
          {contact.phones.map((p) => (
            <li key={p.href}>
              <a href={`tel:${p.href}`} className="inline-flex items-center gap-1.5 whitespace-nowrap py-2.5 underline-offset-4 hover:underline">
                <Phone className="size-3.5 text-gold max-[400px]:hidden" aria-hidden="true" />
                {p.display}
              </a>
            </li>
          ))}
          <li className="-mr-2 flex items-center">
            <WhatsAppInfoLink />
            {social.instagram && (
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SR Catering on Instagram"
                title="Follow us on Instagram"
                className="inline-flex size-10 items-center justify-center transition-colors hover:text-gold"
              >
                <InstagramIcon className="size-5" />
              </a>
            )}
          </li>
        </ul>
      </div>
    </div>
  );
}
