const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#F5EBD0] border-t-2 border-[#7F011F] py-6">
      <div className="text-center">
        <span className="block text-sm text-[#2B1418]">
          © {currentYear}{" "}
          <span className="font-bold text-[#7F011F]">
            Vidi Septian Hadiwibowo
          </span>
          . Hak Cipta Dilindungi.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
