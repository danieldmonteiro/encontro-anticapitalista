export default function Footer() {
  return (
    <footer className="bg-primary text-white text-center py-4 mt-8">
      <p className="text-sm">
        Desenvolvido por <strong>Daniel Monteiro</strong> © {new Date().getFullYear()}
      </p>
    </footer>
  );
}
