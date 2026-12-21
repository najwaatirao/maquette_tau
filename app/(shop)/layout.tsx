import { Footer } from '@/components/site/footer'
import { Header } from '@/components/site/header'

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="contenu">{children}</main>
      <Footer />
    </>
  )
}
