import Image from "next/image";
import ClientScripts from "./ClientScripts";

const bp = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const caseStudies = [
  {
    client: "Vocic",
    service: "Website Design",
    deliverable: "DTC Website Design & Development",
    image: "vocic.png",
  },
  {
    client: "Creality",
    service: "PR Communication",
    deliverable: "200+ media articles from top-tier media in EU and US",
    image: "Creality.png",
  },
  {
    client: "INKWON",
    service: "Crowdfunding Campaign",
    deliverable: "6M+ HKD raised in 2 months, 3,000+ backers",
    image: "inkwon_ks.png",
  },
  {
    client: "Anker",
    service: "Graphic Design",
    deliverable: "Ads creative design",
    image: "anker.png",
  },
  {
    client: "Aotos",
    service: "Crowdfunding Campaign",
    deliverable: "2.7M+ USD raised",
    image: "Aotos_ks.png",
  },
  {
    client: "Litejam",
    service: "Crowdfunding Campaign",
    deliverable: "1M+ USD raised, ROAS at 8",
    image: "Litejam_ks.png",
  },
  {
    client: "iFLYTEK",
    service: "AI Translation Earbud GTM",
    deliverable:
      "3-month GTM execution: paid ads, KOL, PR, UGC content, social media, EDM",
    image: "iflytek.png",
  },
  {
    client: "Kiwibit",
    service: "PR Communication",
    deliverable:
      "Featured by CNET, CNN, Wired, TechCrunch, New York Post, Tom's Guide, and 30+ more",
    image: "Kiwibits.png",
  },
  {
    client: "Popumusic",
    service: "Crowdfunding Campaign",
    deliverable: "90K+ USD raised",
    image: "PopuMusic_ks.png",
  },
  {
    client: "Comulytic",
    service: "PR Communication",
    deliverable:
      "Featured by top-tier media in the US, Japan, Spain, Germany, France, and UK",
    image: "Comulytic.png",
  },
  {
    client: "Movengine",
    service: "Crowdfunding Campaign",
    deliverable: "1M+ HKD raised",
    image: "moveengine.png",
  },
  {
    client: "Cocinare",
    service: "DTC Operations",
    deliverable: "DTC 0-to-1 in the US",
    image: "cocinare.png",
  },
  {
    client: "Viaim",
    service: "Thailand DTC Operations",
    deliverable: "DTC 0-to-1 in Thailand",
    image: "viaim.png",
  },
];

export default function Home() {
  return (
    <>
      <div id="prog" />
      <canvas id="bgCanvas" />

      <nav>
        <a href="#" className="logo" aria-label="Vraydian home">
          <Image
            src={`${bp}/assets/vraydian-logo.png`}
            alt="Vraydian"
            width={96}
            height={24}
            priority
          />
        </a>
        <ul className="nav-links">
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="hero">
        <div>
          <h1 className="hero-h1">
            Leading brand growth<br />
            with global-class<br />
            strategy
          </h1>
          <a href="#contact" className="cta">Contact Us</a>
        </div>
      </section>

      <div id="services">
        <div className="svc-sticky">
          <div className="svc-panel active" data-idx="0">
            <div className="pos-tl">
              <div className="tiny-col">
                <span className="hl">DTC Websites</span>
                <span>Crowdfunding</span>
                <span>Paid Advertising</span>
                <span>Events &amp; PR</span>
              </div>
            </div>
            <div className="pos-tr">
              <div className="tiny-col" style={{ alignItems: "flex-end" }}>
                <span>Shopify</span>
                <span>Custom-coded</span>
                <span>Webflow</span>
                <span>Branding websites</span>
                <span>Landing pages</span>
              </div>
            </div>
            <div className="pos-bl">
              <h2 className="big-t">DTC<br />Websites</h2>
              <p className="svc-d">
                Conversion-optimized brand experiences that reflect your
                positioning and support premium pricing.
              </p>
            </div>
          </div>

          <div className="svc-panel" data-idx="1">
            <div className="pos-tl">
              <div className="tiny-col">
                <span>DTC Websites</span>
                <span className="hl">Crowdfunding</span>
                <span>Paid Advertising</span>
                <span>Events &amp; PR</span>
              </div>
            </div>
            <div className="pos-tr-big">
              <h2 className="big-t">Crowd-<br />funding</h2>
              <p className="svc-d" style={{ marginLeft: "auto" }}>
                Launch playbooks for Kickstarter &amp; Indiegogo, aligning
                story, offer and media to outperform category norms.
              </p>
            </div>
            <div className="pos-bl">
              <div className="tiny-col">
                <span>Creative Production</span>
                <span>Owned &amp; Earned Channels</span>
                <span>Paid Acquisition</span>
                <span>Campaign Management</span>
              </div>
            </div>
          </div>

          <div className="svc-panel" data-idx="2">
            <div className="pos-tl">
              <div className="tiny-col">
                <span>DTC Websites</span>
                <span>Crowdfunding</span>
                <span className="hl">Paid Advertising</span>
                <span>Events &amp; PR</span>
              </div>
            </div>
            <div className="pos-tr">
              <div className="tiny-col" style={{ alignItems: "flex-end" }}>
                <span>Creative Production</span>
                <span>Owned &amp; Earned</span>
                <span>Paid Acquisition</span>
                <span>Campaign Management</span>
              </div>
            </div>
            <div className="pos-bl">
              <h2 className="big-t">Paid<br />Advertising</h2>
              <p className="svc-d">
                Conversion-optimized brand experiences that reflect your
                positioning and support premium pricing.
              </p>
            </div>
          </div>

          <div className="svc-panel" data-idx="3">
            <div className="pos-tl">
              <div className="tiny-col">
                <span>DTC Websites</span>
                <span>Crowdfunding</span>
                <span>Paid Advertising</span>
                <span className="hl">Events &amp; PR</span>
              </div>
            </div>
            <div className="pos-tr-big">
              <h2 className="big-t">Events<br />&amp; PR</h2>
              <p className="svc-d" style={{ marginLeft: "auto" }}>
                Offline and digital activations designed to create spikes in
                awareness with compounding brand value.
              </p>
            </div>
            <div className="pos-bl">
              <div className="tiny-col">
                <span>Event Strategy</span>
                <span>Brand Activations</span>
                <span>Press &amp; Media</span>
                <span>Influencer Events</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section id="case-studies">
        <div className="rv">
          <p className="s-eye">Selected Work</p>
          <h2 className="s-h2">Case Studies</h2>
        </div>
        <div className="car-out rv">
          <div className="car-trk" id="cTrk">
            {caseStudies.map((cs) => (
              <div className="car-sl" key={cs.client}>
                <Image
                  src={`${bp}/assets/${cs.image}`}
                  alt={cs.client}
                  fill
                  sizes="(max-width: 900px) 90vw, 54vw"
                  style={{ objectFit: "cover" }}
                />
                <div className="car-ov">
                  <span className="c-tg">{cs.service}</span>
                  <div className="c-ti">{cs.client}</div>
                  <div className="c-sb">{cs.deliverable}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="car-ct rv">
          <button className="c-bn" id="cPrev" aria-label="Previous">&#8592;</button>
          <button className="c-bn" id="cNext" aria-label="Next">&#8594;</button>
          <div className="dots" id="cDots" />
        </div>
      </section>

      <section id="contact">
        <div className="con-g">
          <div className="rv">
            <p className="s-eye">Get in Touch</p>
            <h2 className="con-h">
              Share a bit about<br />
              your brand<br />
              and goals.
            </h2>
            <br />
            <p className="con-s">
              We&apos;ll follow up with an initial perspective and suggested next
              steps.
            </p>
          </div>
          <form className="form rv" id="contactForm">
            <div className="fr">
              <div className="fg">
                <label htmlFor="name">Name*</label>
                <input id="name" type="text" placeholder="Example: Mark" />
              </div>
              <div className="fg">
                <label htmlFor="email">Email*</label>
                <input id="email" type="email" placeholder="example: vraydian@gmail.com" />
              </div>
            </div>
            <div className="fg">
              <label htmlFor="phone">Phone</label>
              <input id="phone" type="text" placeholder="Example: +44 7000 007800" />
            </div>
            <div className="fg">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                placeholder="Tell us more about your company, industry and products"
              />
            </div>
            <button
              type="submit"
              className="cta"
              style={{ alignSelf: "flex-start", marginTop: 4 }}
            >
              Send
            </button>
          </form>
        </div>
      </section>

      <footer>
        <div>
          <div className="f-lg">
            <Image
              src={`${bp}/assets/vraydian-logo.png`}
              alt="Vraydian"
              width={112}
              height={28}
            />
          </div>
          <div className="f-sb">Leading brand growth with global-class strategy</div>
        </div>
        <div className="f-cs">
          <div className="f-c">
            <h4>Contact</h4>
            <p>Email: mark@vraydian.com</p>
            <p>Phone: +86 18511081783 (CN)</p>
            <p>Phone: +1 4344669553 (US)</p>
          </div>
          <div className="f-c">
            <h4>Social</h4>
            <a href="#">INSTAGRAM</a>
            <a href="#">FACEBOOK</a>
            <a href="#">XIAOHONGSHU</a>
          </div>
          <div className="f-c">
            <h4>Location</h4>
            <p>Room 307, Building C, Zhihui Park</p>
            <p>Yuangang Avenue, Tianhe District</p>
            <p>Guangzhou, Guangdong, China</p>
          </div>
        </div>
        <div className="f-cp">© 2025 Vraydian</div>
      </footer>

      <ClientScripts />
    </>
  );
}
