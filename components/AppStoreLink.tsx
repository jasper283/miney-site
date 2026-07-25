const appStoreUrl =
  'https://apps.apple.com/app/apple-store/id6738577414?pt=121630519&ct=landingpage&mt=8'
const appStoreBadgeUrl =
  'https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83'

export function AppStoreLink() {
  return (
    <a
      href={appStoreUrl}
      aria-label="Download on the App Store"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex transition-opacity hover:opacity-90"
    >
      <img
        src={appStoreBadgeUrl}
        alt=""
        width={250}
        height={83}
        className="h-10 w-auto"
      />
    </a>
  )
}
