import { Head } from 'vite-react-ssg'
import { CONTACT } from '../content/site'
import { Logo } from '../components/Logo'

export default function Privacy() {
  return (
    <div className="paper min-h-screen">
      <Head><title>Privacy · Fashion Forte</title></Head>
      <aside className="ribbon" aria-label="Draft notice">Draft notice for Fashion Forte to approve. Not yet in force.</aside>
      <main className="wrap max-w-[860px] py-20">
        <a href="/" aria-label="Fashion Forte home"><Logo variant="logo" className="h-[72px] text-black" /></a>
        <h1 className="display h2 mt-14">Privacy</h1>
        <div className="measure mt-10 space-y-6">
          <p>This website does not ask for your name, email address or phone number, and has no forms.</p>
          <h2 className="display text-[30px]">What our host records</h2>
          <p>Like every website, our hosting provider keeps short-lived server logs (address, browser, page requested) to keep the site secure and working.</p>
          <h2 className="display text-[30px]">When you contact us</h2>
          <p>Messenger, Facebook, email and phone links take you to those services. What you send there is handled under their own privacy terms and reaches the Fashion Forte team directly.</p>
          <h2 className="display text-[30px]">Questions</h2>
          <p>Write to <a className="underline underline-offset-4" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
          <p><a className="tlink" href="/">Back to the runway</a></p>
        </div>
      </main>
    </div>
  )
}
