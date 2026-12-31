import { Ticker } from "./Ticker";
export const Footer = () => (
  <footer id="Contact">
    <div className="wrap">
      <small>05 / Contact</small>
      <h2>Get in touch</h2>
      <div className="flex gap-6 flex-wrap">
        <a href="https://www.linkedin.com/in/subhasish-bose77">LinkedIn ↗</a>
        <a href="https://www.behance.net/sbose7">Behance ↗</a>
        <a className="ml-auto" href="#top">
          Back to top ↑
        </a>
      </div>
    </div>
    <Ticker footer />
  </footer>
);
