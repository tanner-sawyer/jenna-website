import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__name">Jenna Grace Photography</p>
        <p className="footer__copy">© {new Date().getFullYear()} Jenna Grace Photography. All rights reserved.</p>
      </div>
    </footer>
  )
}
