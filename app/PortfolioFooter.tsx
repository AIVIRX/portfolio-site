export const github = "https://github.com/aivirx";
export const linkedin = "https://www.linkedin.com/in/maicol-cabreja/";
export const mail = "mailto:hello@maicol.me";

export default function PortfolioFooter({ support = false }: { support?: boolean }) {
  return (
    <footer className="signoff" id="contact">
      <div className="wrap">
        <a className="big-mail" href={mail}>Say hello</a>
        <div>
          <a href={mail}>hello@maicol.me</a>
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a href="/resume.pdf">Résumé</a>
          {support ? <a href="/">Home</a> : <a href="/contact/">Support</a>}
          <a href="#home">Back to top</a>
        </div>
        <small>© {new Date().getFullYear()} Maicol Cabreja</small>
      </div>
    </footer>
  );
}
