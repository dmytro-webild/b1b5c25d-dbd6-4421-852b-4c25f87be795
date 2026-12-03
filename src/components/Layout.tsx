import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="crosshair" data-card="hairline" data-pattern="crosshair">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="KINETIC"
          button={{
            text: "Start Building",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="crosshair" data-card="hairline" data-pattern="crosshair">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterWordmark
          title="KINETIC"
          media="image"
          fit
          columns={[
            {
              title: "Configurator",
              links: [
                {
                  text: "Customizer",
                  href: "#hero"
                },
                {
                  text: "3D Inspection",
                  href: "#parts"
                },
                {
                  text: "Materials",
                  href: "#finishes"
                }
              ]
            },
            {
              title: "Support",
              links: [
                {
                  text: "Pricing",
                  href: "#pricing"
                },
                {
                  text: "FAQ",
                  href: "#faq"
                },
                {
                  text: "Customer Care",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "support@kineticsneakers.com",
                  href: "mailto:support@kineticsneakers.com"
                },
                {
                  text: "+1 (800) 554-6384",
                  href: "tel:+18005546384"
                },
                {
                  text: "740 Market St, San Francisco",
                  href: "#contact"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 KINETIC",
              href: "#hero"
            },
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
