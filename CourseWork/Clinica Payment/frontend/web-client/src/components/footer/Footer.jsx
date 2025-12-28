import './Footer.css';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="my-footer mt-auto fixed bottom-0 w-100">
            <div className="copywriter p-2">
                &copy; {year} Clinica.Payment современные медицинкие услуги | Все права защищены ;)
            </div>
        </footer>
    );
};

export default Footer;
