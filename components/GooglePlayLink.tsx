const googlePlayUrl =
  'https://play.google.com/store/apps/details?id=app.miney.prod'
const googlePlayBadgeUrl =
  'https://play.google.com/intl/en_us/badges/images/generic/en_badge_web_generic.png'

export function GooglePlayLink() {
  return (
    <a
      href={googlePlayUrl}
      aria-label="Get it on Google Play"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex transition-opacity hover:opacity-90"
    >
      <img
        src={googlePlayBadgeUrl}
        alt=""
        width={646}
        height={250}
        className="h-[54px] w-auto"
      />
    </a>
  )
}
