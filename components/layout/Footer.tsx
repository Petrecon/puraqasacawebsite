export default function Footer() {
  return (
    <footer className="border-t border-brand-gray mt-16">
      <div className="max-w-6xl mx-auto px-6 py-8 text-xs text-brand-grayDark flex justify-between">
        <span>© {new Date().getFullYear()} PURAQASACA</span>
        <span>Junín, Buenos Aires, Argentina</span>
        {/* TODO: [cambiar texto aquí si querés otro dato en el footer] */}
      </div>
    </footer>
  );
}
