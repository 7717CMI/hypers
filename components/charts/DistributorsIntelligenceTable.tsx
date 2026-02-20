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
    companyName: 'Headwall Photonics Inc.',
    headquarters: 'Bolton, MA, USA',
    geographicalPresence: 'North America, Europe, Asia Pacific',
    productCategory: 'Hyperspectral Camera Modules, Pushbroom Sensors, SWIR Imaging Systems',
    emailAddress: 'info@headwallphotonics.com',
    phoneWhatsApp: '+1 978-353-4050'
  },
  {
    companyName: 'Specim Spectral Imaging Ltd.',
    headquarters: 'Oulu, Finland',
    geographicalPresence: 'Europe, North America, Asia Pacific',
    productCategory: 'Pushbroom Line-Scan Cameras, NIR/SWIR Spectrometers, Microscope-Integrated HSI Systems',
    emailAddress: 'sales@specim.com',
    phoneWhatsApp: '+358 10 424 4400'
  },
  {
    companyName: 'Norsk Elektro Optikk AS (NEO)',
    headquarters: 'Skedsmokorset, Norway',
    geographicalPresence: 'Europe, North America',
    productCategory: 'Hyperspectral Imaging Cameras, Airborne HSI Systems, Optical Gratings',
    emailAddress: 'neo@neo.no',
    phoneWhatsApp: '+47 63 87 87 00'
  },
  {
    companyName: 'Resonon Inc.',
    headquarters: 'Bozeman, MT, USA',
    geographicalPresence: 'North America, Latin America',
    productCategory: 'Benchtop Hyperspectral Imaging Systems, Pushbroom Cameras, HSI Software',
    emailAddress: 'info@resonon.com',
    phoneWhatsApp: '+1 406-586-3356'
  },
  {
    companyName: 'BaySpec Inc.',
    headquarters: 'San Jose, CA, USA',
    geographicalPresence: 'North America, Asia Pacific, Europe',
    productCategory: 'Snapshot Hyperspectral Cameras, OCI Spectrometers, Optical Filters & Coatings',
    emailAddress: 'info@bayspec.com',
    phoneWhatsApp: '+1 408-512-5928'
  },
  {
    companyName: 'Photon etc.',
    headquarters: 'Montreal, Canada',
    geographicalPresence: 'North America, Europe',
    productCategory: 'Hyperspectral Imaging Spectrometers, Precision Lenses, Optical Filters',
    emailAddress: 'info@photonetc.com',
    phoneWhatsApp: '+1 514-385-9555'
  },
  {
    companyName: 'Cubert GmbH',
    headquarters: 'Ulm, Germany',
    geographicalPresence: 'Europe, Middle East & Africa',
    productCategory: 'Snapshot Hyperspectral Cameras, VIS/NIR Imaging Modules, HSI Accessories',
    emailAddress: 'info@cubert-hyperspectral.com',
    phoneWhatsApp: '+49 731 259086 0'
  },
  {
    companyName: 'ITRES Research Ltd.',
    headquarters: 'Calgary, Canada',
    geographicalPresence: 'North America, Asia Pacific, Middle East',
    productCategory: 'Airborne Hyperspectral Sensors, SWIR Cameras, Precision Optical Components',
    emailAddress: 'info@itres.com',
    phoneWhatsApp: '+1 403-250-9944'
  },
  {
    companyName: 'Telops Inc.',
    headquarters: 'Quebec City, Canada',
    geographicalPresence: 'North America, Europe, Asia Pacific',
    productCategory: 'MWIR Hyperspectral Cameras, Imaging Spectrometers, Detectors and Sensors',
    emailAddress: 'info@telops.com',
    phoneWhatsApp: '+1 418-864-7808'
  },
  {
    companyName: 'Surface Optics Corporation',
    headquarters: 'San Diego, CA, USA',
    geographicalPresence: 'North America, Middle East & Africa',
    productCategory: 'Hyperspectral Imaging Systems, Optical Coatings, Medical HSI Devices',
    emailAddress: 'info@surfaceoptics.com',
    phoneWhatsApp: '+1 858-675-7404'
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
