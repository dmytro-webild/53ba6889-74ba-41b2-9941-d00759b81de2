import HeroBoardFrameMedia from "@/components/sections/hero/HeroBoardFrameMedia";
import AboutStatementIconRow from "@/components/sections/about/AboutStatementIconRow";
import FeaturesBentoWidgets from "@/components/sections/features/FeaturesBentoWidgets";
import GalleryTiltCards from "@/components/sections/gallery/GalleryTiltCards";
import TestimonialSpotlightCarousel from "@/components/sections/testimonial/TestimonialSpotlightCarousel";
import FaqTrayAccordion from "@/components/sections/faq/FaqTrayAccordion";
import ContactVisitPhotoTray from "@/components/sections/contact/ContactVisitPhotoTray";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import SunsetScrollBackdrop from "@/components/kit/SunsetScrollBackdrop";
import LoaderChipFillMedia from "@/components/loaders/LoaderChipFillMedia";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />
      <SunsetScrollBackdrop />

      <LoaderChipFillMedia
        label="Boston Cleaning Services INC"
      />

      <div id="home" data-webild-section="HeroBoardFrameMedia" data-webild-section-id="HeroBoardFrameMedia-1" data-section="home">
        <HeroBoardFrameMedia videoSrc="https://storage.googleapis.com/webild/users/user_3N9XNnRiEm5gAUtBOW9ZOCYzqtc/generated/videos/first-build-53ba6889-74ba-41b2-9941-d00759b81de2-1798720161600.mp4"
          className="bg-transparent"
          tag="Somerville & Greater Boston"
          title="Clean homes and offices in Somerville"
          description="Boston Cleaning Services INC handles routine housekeeping, deep cleans, move-out jobs, and office upkeep across Somerville."
          primaryButton={{
            text: "Call us",
            href: "#contact-visit-photo-tray"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/still-life-office-cleaning-process_23-2149343067.jpg"
          imageAlt="office cleaning supplies on a desk"
          introDelay={1.2}
          kpis={[
            {
              label: "Homes cleaned",
              value: "500+",
              delta: "+18%",
              trend: [
                320,
                355,
                390,
                420,
                450,
                480,
                500
              ]
            },
            {
              label: "Repeat clients",
              value: "98%",
              delta: "+3 pts"
            },
            {
              label: "Weekly cleans",
              value: "38 homes",
              trend: [
                24,
                28,
                30,
                32,
                35,
                38
              ]
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementIconRow" data-webild-section-id="AboutStatementIconRow-1" data-section="about" data-tone="card">
        <AboutStatementIconRow
          className="bg-transparent"
          title="Based at 184 Broadway in Somerville, we clean homes and small workplaces for our neighbors. Local cleaners you can rely on to leave every room ready."
          items={[
            {
              icon: "map-pin",
              title: "184 Broadway base",
              description: "Locally rooted in Somerville, serving homes and small offices right in our neighborhood."
            },
            {
              icon: "home",
              title: "500+ homes cleaned",
              description: "Hands-on experience keeping kitchens, bathrooms, bedrooms, and workspaces fresh and ready to use."
            },
            {
              icon: "repeat",
              title: "98% repeat clients",
              description: "Neighbors stay with our crew for careful work and dependable arrival times."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesBentoWidgets" data-webild-section-id="FeaturesBentoWidgets-1" data-section="services" data-tone="deep" data-gallery>
        <FeaturesBentoWidgets
          className="bg-transparent"
          tag="What we clean"
          title="Home and office cleaning services"
          description="Pick the visit that fits your space, from weekly upkeep to a full top-to-bottom scrub."
          backgroundImageSrc="https://img.b2bpic.net/free-photo/high-angle-ablution-laptop-with-napkin_23-2148571856.jpg"
          items={[
            {
              tag: "Homes",
              title: "Residential housekeeping",
              description: "Weekly, bi-weekly, or monthly visits tailored to your home.",
              tags: [
                "Kitchens",
                "Bathrooms",
                "Bedrooms",
                "Living rooms",
                "Floors",
                "Baseboards",
                "Dusting"
              ]
            },
            {
              title: "Homes cleaned",
              description: "Local houses, apartments, and condos across Somerville.",
              value: "500+",
              valueLabel: "across Somerville homes"
            },
            {
              title: "Deep spring cleaning",
              description: "A thorough scrub for baseboards, vents, kitchens, and hard-to-reach spots.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-various-cleaning-products_23-2150829670.jpg",
              imageAlt: "Still life of various cleaning products"
            },
            {
              title: "Move-in / move-out",
              description: "Empty-home cleaning so you hand over keys or unpack with a fresh start.",
              rows: [
                {
                  label: "Inside cabinets and drawers",
                  value: "Included"
                },
                {
                  label: "Ovens, fridges, and sinks",
                  value: "Scrubbed"
                },
                {
                  label: "Closets, shelves, and floors",
                  value: "Detailed"
                }
              ]
            },
            {
              title: "Office & commercial",
              description: "After-hours or daytime upkeep for local offices, studios, and shops.",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-office-cleaning-process_23-2149343068.jpg",
              imageAlt: "Still life of office cleaning process"
            },
            {
              title: "Repeat clients",
              description: "Neighbors and businesses who stick with our crew.",
              value: "98%",
              valueLabel: "return for ongoing visits"
            }
          ]}
        />
      </div>

      <div id="gallery-tilt-cards" data-webild-section="GalleryTiltCards" data-webild-section-id="GalleryTiltCards-1" data-section="gallery-tilt-cards">
        <GalleryTiltCards
          className="bg-transparent"
          linkLabel="Request an estimate"
          title="What comes with every visit"
          items={[
            {
              title: "Fully insured",
              tag: "Protection",
              description: "Your home or office is covered while our team works.",
              href: "#contact-visit-photo-tray",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-office-cleaning-process_23-2149343035.jpg",
              imageAlt: "office cleaning supplies on desk"
            },
            {
              title: "Vetted staff",
              tag: "Our team",
              description: "Every cleaner is trained, background-checked, and experienced.",
              href: "#contact-visit-photo-tray",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-cleaning-home_23-2150453293.jpg",
              imageAlt: "Medium shot woman cleaning home"
            },
            {
              title: "Custom plans",
              tag: "Tailored",
              description: "Schedules built around your rooms, priorities, and budget.",
              href: "#contact-visit-photo-tray",
              imageSrc: "https://img.b2bpic.net/free-photo/student-desk-with-computer-books-notepads-table_169016-49023.jpg",
              imageAlt: "Student desk with computer books and notepads on a table"
            },
            {
              title: "On-time arrival",
              tag: "Reliability",
              description: "We show up when promised so your day stays on track.",
              href: "#contact-visit-photo-tray",
              imageSrc: "https://img.b2bpic.net/free-photo/tea-cup-table_1339-6708.jpg",
              imageAlt: "tea cup on the table"
            },
            {
              title: "Safe products",
              tag: "Supplies",
              description: "Effective cleaning supplies that are safe for families and pets.",
              href: "#contact-visit-photo-tray",
              imageSrc: "https://img.b2bpic.net/free-photo/domestic-cleaning-concept-with-spray-bottle-frame_23-2147700611.jpg",
              imageAlt: "Domestic cleaning concept with spray bottle and frame"
            },
            {
              title: "Satisfaction guarantee",
              tag: "Guarantee",
              description: "Tell us if we missed a spot and we will come back to fix it.",
              href: "#contact-visit-photo-tray",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-woman-s-hand-pouring-milk-cup-table_23-2147936185.jpg",
              imageAlt: "Close-up of woman's hand pouring milk in the cup on table"
            },
            {
              title: "Clear pricing",
              tag: "Estimates",
              description: "Upfront quotes with no surprise charges after the job.",
              href: "#contact-visit-photo-tray",
              imageSrc: "https://img.b2bpic.net/free-photo/curtains-window-decoration-interior_74190-6987.jpg",
              imageAlt: "Curtains and window decoration interior"
            }
          ]}
        />
      </div>

      <div id="customers" data-webild-section="TestimonialSpotlightCarousel" data-webild-section-id="TestimonialSpotlightCarousel-1" data-section="customers">
        <TestimonialSpotlightCarousel
          className="bg-transparent"
          tag="Reviews"
          title="What Somerville neighbors say"
          items={[
            {
              company: "Winter Hill Home",
              quote: "Prompt, polite, and they left every room spotless.",
              name: "Priya Price",
              role: "Somerville resident",
              imageSrc: "https://img.b2bpic.net/free-photo/there-is-nothing-better-than-relaxation-my-bed_329181-7897.jpg",
              imageAlt: "There is nothing better than relaxation in my bed",
              stats: [
                {
                  label: "Service type",
                  value: "Deep clean"
                },
                {
                  label: "Customer rating",
                  value: "5 stars"
                }
              ]
            },
            {
              company: "Broadway Studio",
              quote: "Reliable crew for our office. They never cut corners.",
              name: "James Reid",
              role: "Small business owner",
              imageSrc: "https://img.b2bpic.net/free-photo/cool-young-handsome-smiling-man-casual-outfit-sitting-table-working-laptop_285396-1832.jpg",
              imageAlt: "Cool young handsome smiling man in casual outfit sitting at table working on laptop",
              stats: [
                {
                  label: "Service type",
                  value: "Office clean"
                },
                {
                  label: "Customer rating",
                  value: "5 stars"
                }
              ]
            },
            {
              company: "Davis Square Home",
              quote: "Easy to arrange and the kitchen looks brand new every visit.",
              name: "Olivia Coleman",
              role: "Local homeowner",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-simmering-smiling-bright-kitchen-easy-mood_169016-70828.jpg",
              imageAlt: "Woman simmering and smiling in bright kitchen easy mood",
              stats: [
                {
                  label: "Visit cadence",
                  value: "Biweekly"
                },
                {
                  label: "Customer rating",
                  value: "5 stars"
                }
              ]
            },
            {
              company: "Union Square Loft",
              quote: "Our move-out clean saved us hours and got our full deposit back.",
              name: "Jordan Murphy",
              role: "Apartment tenant",
              imageSrc: "https://img.b2bpic.net/free-photo/couple-lying-happy-floor-their-new-house-mortgage-family_482257-23892.jpg",
              imageAlt: "Couple lying happy on the floor on their new house. Mortgage and family",
              stats: [
                {
                  label: "Service type",
                  value: "Move-out clean"
                },
                {
                  label: "Deposit returned",
                  value: "Full amount"
                }
              ]
            },
            {
              company: "East Somerville Home",
              quote: "They pay attention to the small details I can no longer reach.",
              name: "Hannah Walsh",
              role: "Retiree",
              imageSrc: "https://img.b2bpic.net/free-photo/people-lifestyle-mature-age-concept-horizontal-image-good-looking-confident-female-with-short-dyed-hair-relaxing-home-sitting-comfortably-armchair-smiling-broadly_343059-4375.jpg",
              imageAlt: "People, lifestyle and mature age concept. Horizontal image of good looking confident female with short dyed hair relaxing at home, sitting comfortably in armchair, smiling broadly",
              stats: [
                {
                  label: "Service type",
                  value: "Home clean"
                },
                {
                  label: "Customer rating",
                  value: "5 stars"
                }
              ]
            }
          ]}
        />
      </div>

      <div id="faq-tray-accordion-1" data-webild-section="FaqTrayAccordion" data-webild-section-id="FaqTrayAccordion-1" data-section="faq-tray-accordion-1">
        <FaqTrayAccordion
          tag="Before calling"
          title="Questions"
          highlight="people ask"
          items={[
            {
              title: "Are you fully insured?",
              description: "Yes. Boston Cleaning Services INC is insured and bonded for residential and commercial work."
            },
            {
              title: "Do I need to be home during the cleaning?",
              description: "No. Many clients leave a spare key or door code so we can clean while they are out."
            },
            {
              title: "What cleaning products do you use?",
              description: "We bring professional supplies that are effective on dirt and safe around kids and pets."
            },
            {
              title: "How do I request a free estimate?",
              description: "Send an inquiry through the contact form below or call us directly with details about your home or office to request a free estimate."
            },
            {
              title: "Do you offer one-time and recurring cleanings?",
              description: "Yes. We handle one-time deep cleans as well as regular weekly, biweekly, or monthly cleanings for homes and offices around Somerville."
            }
          ]}
          help={{
            label: "Grace Graham",
            title: "Still have questions?",
            description: "Service coordinator in Somerville. Send an inquiry through our form for a quick reply.",
            cta: {
              text: "Contact us",
              href: "#contact-visit-photo-tray"
            },
            imageSrc: "https://img.b2bpic.net/free-photo/young-cleaning-woman-plaid-shirt-cap-wearing-rubber-gloves-holding-bucket-sponge-looking-camera-smiling-confident-standing-purple-background_141793-110655.jpg",
            imageAlt: "Young cleaning woman in plaid shirt and cap wearing rubber gloves holding bucket and sponge looking at camera smiling confident standing over purple background"
          }}
        />
      </div>

      <div id="contact-visit-photo-tray" data-webild-section="ContactVisitPhotoTray" data-webild-section-id="ContactVisitPhotoTray-1" data-section="contact-visit-photo-tray">
        <ContactVisitPhotoTray
          tag="Free estimate"
          title="Get your free"
          highlight="cleaning quote"
          openTitle="Contact details"
          imageAlt="Arrangement of disinfecting products on a desk"
          nameLabel="Your name"
          emailLabel="Email address"
          dayLabel="Day"
          timeLabel="Time"
          messageLabel="Tell us about your space"
          submitText="Request quote"
          sentText="Thanks, we will reply soon"
          sendingText="Sending..."
          errorText="Not sent, please try again"
          imageSrc="https://img.b2bpic.net/free-photo/arrangement-disinfecting-products-desk_23-2148848548.jpg"
          address="184 Broadway, Somerville, MA 02145, USA"
          phone=""
          email=""
          hours={[]}
          askTime={false}
        />
      </div>
    </>
  );
}
