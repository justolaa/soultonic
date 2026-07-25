// src/pages/MeetRev.jsx
import { Link } from 'react-router-dom';

export default function MeetRev() {
  return (
    <div className="bg-white min-h-screen font-sans">
      
      {/* Hero Header */}
      <div 
        className="relative w-full h-[50vh] bg-cover bg-center flex items-center justify-center text-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-white space-y-3">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Meet Rev. Toyin Olumo</h1>
          <p className="text-sm text-gray-300">
            <Link to="/" className="hover:text-pink-400">Home</Link> / Meet Rev. Toyin Olumo
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="space-y-8 text-gray-700 leading-relaxed text-base">
          
          <p>
            I graduated from Petroleum Training Institute (PTI), Effurun near Warri, Delta State, where I obtained a Higher Diploma in Mechanical Engineering, 1978, 1987.
          </p>

          <p>
            I was employed by the Nigerian National Petroleum Corporation (NNPC) in January 1977 while still at School and sent with other newly recruited staff on Industrial Training attachment to foreign offices and factories of refinery equipment manufacturers in Italy and West Germany in June – December 1977.
          </p>

          {/* Pink Quote Box from PDF */}
          <div className="bg-[#d91b80] text-white p-8 md:p-12 rounded shadow-lg my-10 space-y-4">
            <div className="text-4xl font-serif">“</div>
            <p className="text-lg md:text-2xl font-serif leading-snug">
              At manufacturers' offices and factories in Italy, I participated in courses on engineering design, construction and installation of refinery equipment at Termomeccanica Italiana, La Spezia. Also at Nuovo Pignone offices and factories at Massa and Vibo Valenzia, Italy.
            </p>
          </div>

          <p>
            In West Germany, I attended courses in engineering design, construction and installation of some refinery static equipment at R. STAHL and T. STAHL in Kunzelsau, Ettlingen and Stuttgart. Also at GEA LuftkUhlargesellschaft, Bochum and Apparatebau ROTHEMUHLE (Brandt & Kritzler).
          </p>

          <p>
            I obtained PGD, Petroleum Engineering, Federal University of Technology (FUTO), Owerri, 2001; Diploma in Journalism & TV of the School of Journalism & TV, Frilsham, Hermitage, Newbury, Berkshire, 1982.
          </p>

          {/* Subheading: Courses */}
          <div className="pt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Other Courses Attended:</h3>
            <ul className="list-disc pl-6 space-y-3">
              <li>Essential Petroleum Refining for Mechanical Maintenance Engineers at Japan Cooperative Centre for Petroleum (JCCP), Tokyo Japan, Nov. – Dec. 1987.</li>
              <li>Refinery Rehabilitation Project, Phases 1 & 2 at BEICIP office, Paris, France, 1991.</li>
              <li>Comprehensive Import Supervision Training at Intertec, Houston, Texas, USA., Nov. – Dec. 1994.</li>
            </ul>
          </div>

          <p>
            I retired from the services of NNPC as a Chief Engineer in August 1995. Since retirement, I have been in private practice in the Oil and Gas Industry specialising in the Maintenance/Operation of Refinery Equipment, Surface Storage Tanks, Industrial Piping and Capacity Building.
          </p>

          <p className="font-semibold text-gray-900">
            I am married with children and grandchildren.
          </p>

          <hr className="my-10 border-gray-200" />

          {/* Subheading: Church Ministry */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-pink-600">The Church Ministry</h2>
            
            <p>
              I obtained Diploma in Theology and Religious Studies of Immanuel College of Theology, Ibadan, 2000.
            </p>

            <p>
              Master of Divinity (M.Div.), Crowther Graduate Theological Seminary, Igbein Abeokuta, 2017. I obtained a doctoral degree, Doctor of Ministry (D.Min.) in June 2022.
            </p>

            <p>
              I was commissioned deacon, 2000; ordained as a priest at the Methodist Church Nigeria Cathedral, Gbogi quarters, Akure on 5th October 2003. Preferred as a Presbyter, 2009.
            </p>

            <p>
              I candidated at Methodist Church Nigeria, Warri Circuit, Ilesa Diocese, 1997.
            </p>

            <p>
              At Methodist Church Nigeria(MCN), Warri Circuit, I served variously as the Secretary of the Youth Association, and the Methodist Evangelical Movement(MEM) of the Circuit. I was actively involved in Evangelism, organising crusades and outreaches under close supervision of the Methodist Evangelical Movement (MEM) in the rural areas of Delta State, in Otujeremi, Ekrokpe, Orhuwhorun, Ughelli, Agbara-Otor and Asaba. In all these places Churches were planted.
            </p>

            <p>
              After my services in Warri, the Conference of the Methodist Church Nigeria posted me to MCN, Festac Circuit, Lagos in 2005 as one of the Circuit Ministers. I was later posted to a newly established Church at Alaba International as the Minister in charge.
            </p>

            <p>
              In October 2008, the MCN Conference posted me to The Chapel of the Healing Cross, Idi-Araba, an ecumenical Chapel. I was welcomed by the Chapel Council and assigned duties by the outgoing Chief Resident Minister, Very Rev. Moronfolu Euler-Ajayi. Later a new Chief Resident Minister assumed office, The Venerable & Arch. Tunde Osho who was supportive throughout my stay in the Chapel.
            </p>

            <p>
              As a Resident Minister in the Chapel, I coordinated the Bible Study and Prayer Projects (BISAPP) for a period of two years. A compiled draft copy of the Bible Studies within the said period was deposited at the Chapel Archive for future reference.
            </p>

            <p>
              I also coordinated the activities of the Evangelism and Missions Group. The Group reached out to the communities through organised Medical Camps, Food Kitchen and visits to the Hospital wards in LUTH where the care and love of Christ were shared with the patients.
            </p>

            <p>
              On invitation and by CRM's approval I led Home Fellowship/Retreat of some Fellowship/Organised groups of the Chapel. I also conducted Holy Communion every Friday evening, followed immediately with prayer meeting, Come Let Us Pray Together (CLUPT).
            </p>

            <p>
              To the glory of God I served at the Chapel of the Healing Cross, Idi-Araba for a Period of six years.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}