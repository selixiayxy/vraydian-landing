import Image from "next/image";
import ClientScripts from "./ClientScripts";

export default function Home() {
  return (
    <>
      <div id="prog" />
      <canvas id="bgCanvas" />

      <nav>
        <a href="#" className="logo" aria-label="Vraydian home">
          <Image
            src="/assets/vraydian-logo.png"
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
            <div className="car-sl">
              <canvas data-si="0" />
              <div className="car-ov">
                <span className="c-tg">DTC Websites</span>
                <div className="c-ti">INKWON Tag</div>
                <div className="c-sb">Kickstarter · $180K raised · 2,400% funded</div>
              </div>
            </div>
            <div className="car-sl">
              <canvas data-si="1" />
              <div className="car-ov">
                <span className="c-tg">Paid Advertising</span>
                <div className="c-ti">iFLYTEK AI Earbuds</div>
                <div className="c-sb">Meta + KOL · Global launch campaign</div>
              </div>
            </div>
            <div className="car-sl">
              <canvas data-si="2" />
              <div className="car-ov">
                <span className="c-tg">Crowdfunding</span>
                <div className="c-ti">Anker SOLIX</div>
                <div className="c-sb">World Cup activation · Multi-market</div>
              </div>
            </div>
            <div className="car-sl">
              <canvas data-si="3" />
              <div className="car-ov">
                <span className="c-tg">Events &amp; PR</span>
                <div className="c-ti">Accolade Student</div>
                <div className="c-sb">Xiaohongshu + WeChat · AU market</div>
              </div>
            </div>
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
              src="/assets/vraydian-logo.png"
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
