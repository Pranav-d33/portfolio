const links = [
  { label: "GitHub", href: "https://github.com/Pranav-d33" },
  { label: "Hugging Face", href: "https://huggingface.co/luffy19" },
  { label: "LinkedIn", href: "https://linkedin.com/in/prannav-dhiran" },
  { label: "Substack", href: "https://ashborn2.substack.com" },
  { label: "X", href: "https://x.com/Prannav_ai" },
];

export function InkFooter() {
  return (
    <footer className="site-footer lg:ml-[280px] pb-28 lg:pb-8">
      <blockquote className="site-footer__quote">
        “Not everything is meant to be, but everything is worth trying.”
      </blockquote>
      <span>Pranav Dhiran</span>
      <a href="mailto:dhiranpranav72@gmail.com">dhiranpranav72@gmail.com</a>
      <ul className="site-footer__links">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <span className="site-footer__year">© {new Date().getFullYear()}</span>
    </footer>
  );
}
