import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
function Contactbar(){
    return(
        <>
        <section className="px-6 py-6">
  <div className="grid grid-cols-1 gap-6 md:rounded-full bg-gradient-to-r from-[#3A3456] to-[#211E2E] px-8 py-6 text-white md:grid-cols-3">
    
    {/* Location */}
    <div className="flex items-center gap-4">
      <div className="text-3xl text-[#C0B7E8]"><FontAwesomeIcon icon={faLocationDot} /></div>
      <div>
        <h3 className="font-bold">Pay Us a Visit</h3>
        <p className="text-sm">Union St, Seattle, WA 98101</p>
      </div>
    </div>

    {/* Phone */}
    <div className="flex items-center gap-4 md:border-x md:border-white/40 md:px-6">
      <div className="text-3xl text-[#C0B7E8]"><FontAwesomeIcon icon={faPhone} /></div>
      <div>
        <h3 className="font-bold">Give Us a Call</h3>
        <p className="text-sm">(110) 1111-1010</p>
      </div>
    </div>

    {/* Email */}
    <div className="flex items-center gap-4">
      <div className="text-3xl text-[#C0B7E8]"><FontAwesomeIcon icon={faEnvelope} /></div>
      <div>
        <h3 className="font-bold">Send Us a Message</h3>
        <p className="text-sm">Contact@HydraVTech.com</p>
      </div>
    </div>

  </div>
</section>
        </>
    )
}
export default Contactbar