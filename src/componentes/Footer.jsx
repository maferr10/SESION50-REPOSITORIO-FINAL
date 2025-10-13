import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
export function Footer(){
    return (
        <footer>
        <div className="md:columns-2">
            <section>
            <h3>Datos de la empresa</h3>
            <h4>Direccion</h4>
            <p>971 Santa Clorinda San Martin de Porres</p>
            <h4>Telefonos: </h4>
            <p>971 845 362</p>
            <h4>Correo</h4>
            <p>cetpro@cetpro@gmail.com</p>
            </section>

            <section>
                <h4>Ubicacion</h4>
                <div>
                    <iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3902.34663617231!2d-77.06295722579449!3d-12.019640241394551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105cede39f7dc47%3A0x73c5c016d20e66a3!2sCETPRO%20San%20Mart%C3%ADn%20de%20Porres!5e0!3m2!1ses!2spe!4v1760372398523!5m2!1ses!2spe"
  width="100%"
  height="300"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Mapa CETPRO San Martín de Porres"
/>

                   
                </div>
                <article>
                    <FaFacebook/>
                    <FaInstagram/>
                    <FaTwitter/>
                </article>
            </section>
        </div>
        </footer>
    )
}