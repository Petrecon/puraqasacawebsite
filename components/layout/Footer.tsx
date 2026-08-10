export default function Footer() {
  return (
    <footer className="border-t border-brand-gray dark:border-neutral-700 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-8 text-xs text-brand-grayDark dark:text-neutral-400 flex justify-between items-center">
        <span>© {new Date().getFullYear()} PURAQASACA</span>
        <a
          href={process.env.NEXT_PUBLIC_INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-brand-black transition-colors"
        >
          Instagram
        </a>
        <span>Junín, Buenos Aires, Argentina</span>
        {/* TODO: [cambiar texto aquí si querés otro dato en el footer] */}
      </div>
    </footer>
  );
}
