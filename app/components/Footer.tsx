import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container-custom py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Image
              src="/logo.png"
              alt="Vantage"
              width={120}
              height={34}
              className="h-7 w-auto"
            />
            <p className="text-gray-600 text-sm">
              Designed for decisions
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-6 text-sm text-gray-600">
            <a
              href="mailto:hello@vantage-bi.com"
              className="hover:text-primary-red transition-colors"
            >
              hello@vantage-bi.com
            </a>
            <span className="text-gray-400">© Vantage</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
