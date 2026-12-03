import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import FeaturesVerticalWordmark from "@/components/sections/features/FeaturesVerticalWordmark";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import PricingAxisColumns from "@/components/sections/pricing/PricingAxisColumns";
import FaqTrackedRows from "@/components/sections/faq/FaqTrackedRows";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/sneaker-pegasus/model.210930f895ee.glb"
        scale={2}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="KNT X1"
          modelPose={{}}
          colorLabel="Colorway"
          items={[
            {
              name: "Stealth Black"
            }
          ]}
          modelLabel="Series"
          model="KNT-01"
          introDelay={2.6}
          media="model"
          productImageAlt="Custom high top 3D sneaker design in dark studio light"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="PARTS"
          title="KNTC-01"
          items={[
            {
              title: "Upper Mesh",
              type: "Material",
              value: "Knit Mesh"
            },
            {
              title: "Sole Unit",
              type: "Rubber",
              value: "Dual Air"
            },
            {
              title: "Lacing System",
              type: "Hardware",
              value: "Recycled"
            },
            {
              title: "Heel Counter",
              type: "Support",
              value: "TPU Shell"
            },
            {
              title: "Midsole Foam",
              type: "Cushioning",
              value: "EVA Foam"
            },
            {
              title: "Outsole Grip",
              type: "Traction",
              value: "Treaded"
            },
            {
              title: "Insole Liner",
              type: "Comfort",
              value: "Arch Flex"
            },
            {
              title: "Tongue Badge",
              type: "Branding",
              value: "Custom ID"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/close-up-basketball-shoes_23-2150847254.jpg"
          productImageAlt="Close up on basketball shoes"
        />
      </div>

      <div id="finishes" data-webild-section="FeaturesVerticalWordmark" data-webild-section-id="FeaturesVerticalWordmark-1" data-section="finishes">
        <FeaturesVerticalWordmark
          title="LAYER"
          items={[
            {
              title: "Precision sole selection",
              description: "Switch between high-traction street treads and lightweight cushioning options."
            },
            {
              title: "Dynamic lacing system",
              description: "Select lace materials, weave patterns, and accent colors instantly."
            },
            {
              title: "Premium upper materials",
              description: "Toggle between breathable recycled mesh and full-grain leather finishes."
            }
          ]}
          model={{
            ry: 360
          }}
          media="model"
          productImageAlt="Interactive 3D sneaker design showing customizable upper and sole components"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "The realistic reflections and lighting make material choices completely clear.",
              name: "Andre Turner",
              role: "Footwear designer"
            },
            {
              quote: "Being able to test mesh against full-grain leather in real time is incredible.",
              name: "Katie Sullivan",
              role: "Product tester"
            },
            {
              quote: "The model loads instantly and swapping colors takes less than a second.",
              name: "Caleb Henderson",
              role: "Sneaker enthusiast"
            },
            {
              quote: "The 360 rotation lets me verify every stitch line before adding to cart.",
              name: "Priya Hayes",
              role: "Digital artist"
            }
          ]}
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="pricing" data-webild-section="PricingAxisColumns" data-webild-section-id="PricingAxisColumns-1" data-section="pricing">
        <PricingAxisColumns
          counter="02 tiers"
          title="Starter Builds"
          description="Select a base tier and customize materials with live price updates."
          items={[
            {
              name: "Standard Build",
              price: "$120",
              period: "per pair",
              description: "Clean, light design with recycled performance mesh.",
              features: [
                "Synthetic sole options",
                "Standard flat laces",
                "Recycled mesh upper"
              ],
              button: {
                text: "Start building",
                href: "#finishes"
              }
            },
            {
              name: "Premium Build",
              price: "$180",
              period: "per pair",
              description: "High-grade leather finishes and engineered grip soles.",
              features: [
                "Advanced grip tread",
                "Custom metal laces",
                "Full-grain leather"
              ],
              button: {
                text: "Start building",
                href: "#finishes"
              }
            }
          ]}
          model={{
            rx: -27,
            ry: 360,
            radius: 7,
            scale: 0.85,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="faq" data-webild-section="FaqTrackedRows" data-webild-section-id="FaqTrackedRows-1" data-section="faq">
        <FaqTrackedRows
          title="Build FAQ"
          items={[
            {
              question: "Can I save my 3D configuration?",
              answer: "Yes, create a free account to save ongoing builds and revisit them anytime."
            },
            {
              question: "What is the typical shipping time?",
              answer: "Custom pair orders are built to spec and ship within 10 to 14 business days."
            },
            {
              question: "Are your upper materials eco-friendly?",
              answer: "We offer certified recycled mesh and sustainably sourced leather choices."
            },
            {
              question: "Can I edit my design after checkout?",
              answer: "Design edits are supported within 24 hours of placing your order."
            },
            {
              question: "What is your warranty policy?",
              answer: "Every custom sneaker includes a two-year warranty covering material craftsmanship and sole bonding."
            }
          ]}
          model={{
            rx: -15,
            ry: 370,
            radius: 10,
            scale: 0.8,
            sm: {
              radius: 10,
              scale: 0.95
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Get in Touch"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "Address",
              value: "740 Market St, San Francisco, CA 94102"
            },
            {
              label: "Email",
              value: "support@kineticsneakers.com",
              href: "mailto:support@kineticsneakers.com"
            },
            {
              label: "Phone",
              value: "+1 (800) 554-6384",
              href: "tel:+18005546384"
            },
            {
              label: "Hours",
              value: "Mon-Fri 9:00 AM - 6:00 PM PST"
            }
          ]}
          nameLabel="Name"
          emailLabel="Email"
          messageLabel="Message"
          submitText="Send message"
          successText="Thank you. Our design team will get back to you within 24 hours."
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </div>
    </>
  );
}
