'use client'

interface DistributorData {
  companyName: string
  headquarters: string
  geographicalPresence: string
  productCategory: string
  emailAddress: string
  phoneWhatsApp: string
}

const sampleDistributorData: DistributorData[] = [
  {
    companyName: 'MedRad Global Distributors Inc.',
    headquarters: 'San Francisco, CA, USA',
    geographicalPresence: 'North America, Europe, Asia Pacific',
    productCategory: 'Linear Accelerators, Treatment Planning Software',
    emailAddress: 'info@medradglobal.com',
    phoneWhatsApp: '+1 415-555-0100'
  },
  {
    companyName: 'OncoSupply International',
    headquarters: 'London, UK',
    geographicalPresence: 'Europe, Middle East, Africa',
    productCategory: 'Proton Therapy Systems, Dosimetry Equipment',
    emailAddress: 'contact@oncosupplyintl.com',
    phoneWhatsApp: '+44 20 7946 0958'
  },
  {
    companyName: 'Asia Pacific RadTech Solutions',
    headquarters: 'Singapore',
    geographicalPresence: 'Asia Pacific, Middle East',
    productCategory: 'CT Simulators, Patient Positioning Systems',
    emailAddress: 'sales@apradtech.com.sg',
    phoneWhatsApp: '+65 6234 5678'
  },
  {
    companyName: 'RadOnc Distribution Network',
    headquarters: 'Toronto, Canada',
    geographicalPresence: 'North America',
    productCategory: 'Brachytherapy Systems, Quality Assurance Devices',
    emailAddress: 'info@radoncdist.ca',
    phoneWhatsApp: '+1 416-555-0200'
  },
  {
    companyName: 'European RadTherapy Supplies',
    headquarters: 'Berlin, Germany',
    geographicalPresence: 'Europe',
    productCategory: 'MRI Simulators, Beam Modulation Systems',
    emailAddress: 'vertrieb@euradtherapy.de',
    phoneWhatsApp: '+49 30 1234 5678'
  },
  {
    companyName: 'LatAm Oncology Equipment Co.',
    headquarters: 'Sao Paulo, Brazil',
    geographicalPresence: 'Latin America',
    productCategory: 'Gamma Knife Systems, CyberKnife Systems',
    emailAddress: 'contato@latamoncology.com.br',
    phoneWhatsApp: '+55 11 3456 7890'
  },
  {
    companyName: 'Middle East RadMed Trading',
    headquarters: 'Dubai, UAE',
    geographicalPresence: 'Middle East, Africa',
    productCategory: 'Radiation Oncology Information Systems, Software Solutions',
    emailAddress: 'sales@meradmed.ae',
    phoneWhatsApp: '+971 4 123 4567'
  },
  {
    companyName: 'Pacific Proton Healthcare',
    headquarters: 'Tokyo, Japan',
    geographicalPresence: 'Asia Pacific',
    productCategory: 'Cyclotron Based Proton Systems, Carbon Ion Therapy Systems',
    emailAddress: 'info@pacificproton.jp',
    phoneWhatsApp: '+81 3 5678 9012'
  },
  {
    companyName: 'AfriRad Medical Solutions',
    headquarters: 'Johannesburg, South Africa',
    geographicalPresence: 'Africa, Middle East',
    productCategory: 'Linear Accelerators, Treatment Delivery Systems',
    emailAddress: 'sales@afrirad.co.za',
    phoneWhatsApp: '+27 11 234 5678'
  },
  {
    companyName: 'NordicRad Instruments AB',
    headquarters: 'Stockholm, Sweden',
    geographicalPresence: 'Europe, North America',
    productCategory: 'Adaptive Treatment Planning, AI Analytics Software',
    emailAddress: 'info@nordicrad.se',
    phoneWhatsApp: '+46 8 765 4321'
  }
]

interface DistributorsIntelligenceProps {
  title?: string
  height?: number
}

export default function DistributorsIntelligence({ title }: DistributorsIntelligenceProps) {
  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Distributor Intelligence Database</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr>
              <th colSpan={4} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black uppercase">
                Company Information
              </th>
              <th colSpan={2} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black uppercase">
                Contact Details
              </th>
            </tr>
            <tr className="bg-gray-100">
              <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
                Company Name
              </th>
              <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
                Headquarters
              </th>
              <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[200px]">
                Geographical Presence
              </th>
              <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[250px]">
                Product/Product Category
              </th>
              <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
                Email Address (verified / generic)
              </th>
              <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[160px]">
                Phone / WhatsApp
              </th>
            </tr>
          </thead>
          <tbody>
            {sampleDistributorData.map((distributor, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black font-medium">{distributor.companyName}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{distributor.headquarters}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{distributor.geographicalPresence}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{distributor.productCategory}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                  <a href={`mailto:${distributor.emailAddress}`}>{distributor.emailAddress}</a>
                </td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{distributor.phoneWhatsApp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
