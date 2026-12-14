import { Head } from 'vite-react-ssg'
import { Logo } from '../components/Logo'

export default function NotFound() {
  return (
    <div className="stage grid min-h-screen place-items-center px-6 text-center">
      <Head><title>Not found · Fashion Forte</title></Head>
      <main>
        <Logo variant="mark" className="mx-auto h-24 text-[color:var(--gold)]" />
        <h1 className="display mt-10 text-[clamp(40px,7vw,88px)]">This page is not on the runway.</h1>
        <a className="tlink mt-10" href="/">Back to Fashion Forte</a>
      </main>
    </div>
  )
}
