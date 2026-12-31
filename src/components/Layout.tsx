import { Outlet } from "react-router-dom";
import NavbarFloatingPillMedia from "@/components/navbars/NavbarFloatingPillMedia";
import FooterTrayWordmark from "@/components/sections/footer/FooterTrayWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="chip" data-card="tray" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFloatingPillMedia
          brand="Boston Cleaning Services INC"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Why Us",
              href: "#gallery-tilt-cards"
            },
            {
              name: "Reviews",
              href: "#customers"
            },
            {
              name: "FAQ",
              href: "#faq-tray-accordion-1"
            }
          ]}
          cta={{
            text: "Free Estimate",
            href: "#contact-visit-photo-tray"
          }}
          introDelay={1.2}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/53ba6889-74ba-41b2-9941-d00759b81de2-1798720154631.svg"
        />
      </header>
      <main className="flex-grow" data-button="chip" data-card="tray" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterTrayWordmark
          brand="Boston Cleaning Services INC"
          wordmark="Boston Cleaning."
          columns={[
            {
              title: "Services",
              links: [
                {
                  text: "Residential Cleaning",
                  href: "#services"
                },
                {
                  text: "Move-In & Move-Out",
                  href: "#services"
                },
                {
                  text: "Commercial Cleaning",
                  href: "#services"
                },
                {
                  text: "Free Estimate",
                  href: "#contact-visit-photo-tray"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "What We Include",
                  href: "#gallery-tilt-cards"
                },
                {
                  text: "Reviews",
                  href: "#customers"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "FAQ",
                  href: "#faq-tray-accordion-1"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "Call us",
                  href: "#contact-visit-photo-tray"
                },
                {
                  text: "Email us",
                  href: "#contact-visit-photo-tray"
                },
                {
                  text: "184 Broadway, Somerville, MA 02145, USA",
                  href: "#contact-visit-photo-tray"
                }
              ]
            }
          ]}
          copyright="© 2026 Boston Cleaning Services INC. All rights reserved."
          topText="Back to top"
          logoSrc="https://storage.googleapis.com/webild/generated/logos/53ba6889-74ba-41b2-9941-d00759b81de2-1798720154631.svg"
        />
      </footer>
    </div>
  );
}
