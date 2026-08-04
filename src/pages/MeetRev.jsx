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
           Graduated from Petroleum Training Institute (PTI), Effurun, Delta State, with a Higher Diploma in Mechanical Engineering (1978, 1987). Joined NNPC in January 1977 while still in school. Sent for Industrial Training to refinery equipment manufacturers in Italy and West Germany. Attachment ran from June–December 1977.
          </p>

          <p>
            Obtained a Post-Graduate Diploma in Petroleum Engineering at Federal University of Technology (FUTO), Owerri Imo state in 2001. Another diploma in Journalism & TV production at the School of Journalism & TV, Newbury, Berkshire, UK in 1982.
          </p>

          {/* Subheading: Courses */}
          <div className="pt-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Other Courses Attended:</h3>
            <ul className="list-disc pl-6 space-y-3">
              <li>Essential Petroleum Refining for Mechanical Maintenance Engineers at Japan Cooperative Centre for Petroleum (JCCP), Tokyo Japan, Nov – Dec 1987.</li>
              <li>Refinery Rehabilitation Project, Phases 1 & 2 at BEICIP office, Paris, France, 1991.</li>
              <li>Comprehensive Import Supervision Training at Intertec, Houston, Texas, USA., Nov – Dec 1994.</li>
            </ul>
          </div>

          <p>
            Retired as a Chief Engineer from NNPC in August 1995. Since retirement, He has been consulting in Oil and Gas opertaional services specialising in the refinery equipment maintenance, surface storage tanks, industrial piping and capacity building to date.
          </p>

          <p className="text-gray-900">
           He is married with children and have grandchildren.
          </p>

          <hr className="my-10 border-gray-200" />

          {/* Subheading: Church Ministry */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-pink-600">The Church Ministry</h2>
            
            <p>
              He obtained Diploma in Theology and Religious Studies at Immanuel College of Theology, Ibadan Oyo state in the year 2000.
            </p>

            <p>
              Master of Divinity (M.Div.), Crowther Graduate Theological Seminary, Abeokuta, Ogun State in 2017 and a doctorate degree, Doctor of Ministry (D.Min.) in June 2022.
            </p>

            <p>
              He was commissioned deacon in the year 2000 and ordained as a priest at the Methodist Church Nigeria Cathedral, Gbogi quarters, Akure, Ondo State on 5th October 2003. Preferred as a Presbyter in 2009.
            </p>

            <p>
              He was candidated at Methodist Church Nigeria, Warri Circuit, Ilesa Diocese Osun State in 1997.
            </p>

            <p>
              At Methodist Church Nigeria (MCN), Warri Circuit, He served as the Secretary of the Youth Association, and the Methodist Evangelical Movement (MEM) of the Circuit. He was actively involved in Evangelism, organising crusades and outreaches under close supervision of the Methodist Evangelical Movement (MEM) in the rural areas of Otujeremi, Ekrokpe, Orhuwhorun, Ughelli, Agbara-Otor and Asaba in Delta State.
            </p>

            <p>
              In 2005, he was posted to MCN, Festac Circuit, Lagos as one of the Circuit Ministers and later posted to a newly established Church at Alaba International as the Minister-in-Charge.
            </p>

            <p>
              In October 2008, the MCN Conference posted him to The Chapel of the Healing Cross, Idi-Araba, an ecumenical Chapel. He was welcomed by the Chapel Council and assigned duties by the outgoing Chief Resident Minister, Very Rev. Moronfolu Euler-Ajayi. Later a new Chief Resident Minister assumed office, The Venerable & Arch. Tunde Osho who was supportive throughout his stay in the Chapel.
            </p>

            <p>
              As a Resident Minister in the Chapel, he coordinated the Bible Study and Prayer Projects (BISAPP) for a period of two years. A compiled draft copy of the Bible Studies within the said period was deposited at the Chapel Archive for future reference.
            </p>

            <p>
              He also coordinated the activities of the Evangelism and Missions Group. The Group reached out to the communities through organised Medical Camps, Food Kitchen and visits to the Hospital wards in LUTH where the care and love of Christ were shared with the patients.
            </p>

            <p>
              On invitation and by CRM's approval He led Home Fellowship/Retreat of some Fellowship/Organised groups of the Chapel. He also conducted Holy Communion every Friday evening, followed immediately with prayer meeting, Come Let Us Pray Together (CLUPT).
            </p>

            <p>
              To the glory of God he served at the Chapel of the Healing Cross, Idi-Araba for a Period of six years.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}