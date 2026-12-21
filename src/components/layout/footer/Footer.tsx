import { ScrollLink } from "@/components/ui/ScrollLink";
import { SocialIcon } from "@/components/ui/icons";
import { siteConfig, type SocialNetwork } from "@/config/site";
import { footerServices, footerStudio } from "@/content/footer";
import { FooterMotion } from "./FooterMotion";
import { FooterPillar } from "./FooterPillar";
import { PlanLinks } from "./PlanLinks";
import "./footer.css";

const networks = Object.keys(siteConfig.social) as SocialNetwork[];

export function Footer() {
  return (
    <footer>
      <div id="fg">
        <div className="fs l" style={{ gridArea: "a" }}>
          <h3>Services</h3>
          <ul>
            {footerServices.map((item) => (
              <li key={item.label}>
                <ScrollLink href="#book" need={item.need}>
                  {item.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="fs l" style={{ gridArea: "b" }}>
          <h3>Contacts</h3>
          <ul id="fc">
            <li>
              <ScrollLink href="#book">Book a call</ScrollLink>
            </li>
            {siteConfig.email && (
              <li>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
            )}
            <li>
              <ScrollLink href="#ai">Ask an AI about us</ScrollLink>
            </li>
            <li>
              <span>{siteConfig.location}</span>
            </li>
          </ul>
        </div>
        <FooterPillar />
        <div className="fs r" style={{ gridArea: "c" }}>
          <h3>Plans</h3>
          <PlanLinks />
        </div>
        <div className="fs r" style={{ gridArea: "d" }}>
          <h3>Studio</h3>
          <ul>
            {footerStudio.map((item) => (
              <li key={item.href}>
                <ScrollLink href={item.href}>{item.label}</ScrollLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="fe">
          <div id="so">
            {networks.map((network) => {
              const url = siteConfig.social[network];
              return url ? (
                <a key={network} href={url} target="_blank" rel="noopener" aria-label={`VOYDZ on ${network}`}>
                  <SocialIcon network={network} />
                </a>
              ) : (
                <span key={network}>
                  <SocialIcon network={network} />
                </span>
              );
            })}
          </div>
          <ScrollLink href="#top">Back to top</ScrollLink>
          <p>
            © {siteConfig.year} {siteConfig.name}
          </p>
        </div>
        <div className="ff">
          <b>{siteConfig.name}</b>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
      <FooterMotion />
    </footer>
  );
}
