'use client'

interface CustomerData {
  companyName: string
  yearEstablished: number | string
  headquarters: string
  noOfEmployees: string
  revenueTurnover: string
  keyContactPerson: string
  emailAddress: string
}

const sampleCustomerData: CustomerData[] = [
  {
    companyName: 'Varian Medical Systems',
    yearEstablished: 1948,
    headquarters: 'Palo Alto, CA, USA',
    noOfEmployees: '10,000+',
    revenueTurnover: '$3,200',
    keyContactPerson: 'Dr. Kolleen Kennedy',
    emailAddress: 'k.kennedy@varian.com'
  },
  {
    companyName: 'Elekta AB',
    yearEstablished: 1972,
    headquarters: 'Stockholm, Sweden',
    noOfEmployees: '4,700',
    revenueTurnover: '$1,580',
    keyContactPerson: 'Gustaf Salford',
    emailAddress: 'g.salford@elekta.com'
  },
  {
    companyName: 'Accuray Incorporated',
    yearEstablished: 1990,
    headquarters: 'Sunnyvale, CA, USA',
    noOfEmployees: '1,200',
    revenueTurnover: '$420',
    keyContactPerson: 'Dr. Suzanne Winter',
    emailAddress: 's.winter@accuray.com'
  },
  {
    companyName: 'IBA (Ion Beam Applications)',
    yearEstablished: 1986,
    headquarters: 'Louvain-la-Neuve, Belgium',
    noOfEmployees: '1,800',
    revenueTurnover: '$380',
    keyContactPerson: 'Olivier Legrain',
    emailAddress: 'o.legrain@iba-group.com'
  },
  {
    companyName: 'Mevion Medical Systems',
    yearEstablished: 2004,
    headquarters: 'Littleton, MA, USA',
    noOfEmployees: '350',
    revenueTurnover: '$165',
    keyContactPerson: 'Dr. Andrew Hinson',
    emailAddress: 'a.hinson@mevion.com'
  },
  {
    companyName: 'ViewRay Inc.',
    yearEstablished: 2007,
    headquarters: 'Denver, CO, USA',
    noOfEmployees: '680',
    revenueTurnover: '$95',
    keyContactPerson: 'Scott Drake',
    emailAddress: 's.drake@viewray.com'
  },
  {
    companyName: 'Hitachi Healthcare',
    yearEstablished: 1910,
    headquarters: 'Tokyo, Japan',
    noOfEmployees: '6,200',
    revenueTurnover: '$2,850',
    keyContactPerson: 'Takashi Nagano',
    emailAddress: 't.nagano@hitachi-healthcare.com'
  },
  {
    companyName: 'Brainlab AG',
    yearEstablished: 1989,
    headquarters: 'Munich, Germany',
    noOfEmployees: '2,100',
    revenueTurnover: '$520',
    keyContactPerson: 'Stefan Vilsmeier',
    emailAddress: 's.vilsmeier@brainlab.com'
  },
  {
    companyName: 'Philips Healthcare',
    yearEstablished: 1891,
    headquarters: 'Amsterdam, Netherlands',
    noOfEmployees: '12,500',
    revenueTurnover: '$4,100',
    keyContactPerson: 'Dr. Shez Partovi',
    emailAddress: 's.partovi@philips.com'
  },
  {
    companyName: 'Siemens Healthineers',
    yearEstablished: 1896,
    headquarters: 'Erlangen, Germany',
    noOfEmployees: '15,000',
    revenueTurnover: '$5,600',
    keyContactPerson: 'Dr. Peter Schardt',
    emailAddress: 'p.schardt@siemens-healthineers.com'
  },
  {
    companyName: 'RaySearch Laboratories',
    yearEstablished: 2000,
    headquarters: 'Stockholm, Sweden',
    noOfEmployees: '450',
    revenueTurnover: '$78',
    keyContactPerson: 'Johan Lof',
    emailAddress: 'j.lof@raysearchlabs.com'
  },
  {
    companyName: 'Novalis Certified',
    yearEstablished: 2003,
    headquarters: 'Los Angeles, CA, USA',
    noOfEmployees: '280',
    revenueTurnover: '$45',
    keyContactPerson: 'Dr. Robert Timmerman',
    emailAddress: 'r.timmerman@novalis.com'
  }
]

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Intelligence Database</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse">
          <thead>
            <tr>
              <th colSpan={5} className="bg-[#E8C4A0] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black uppercase">
                Company Information
              </th>
              <th colSpan={2} className="bg-[#87CEEB] border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black uppercase">
                Contact Details
              </th>
            </tr>
            <tr className="bg-gray-100">
              <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
                Company Name
              </th>
              <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[120px]">
                Year Established
              </th>
              <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[180px]">
                Headquarters
              </th>
              <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[140px]">
                No. of Employees (est.)(if available)
              </th>
              <th className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-right text-xs font-semibold text-black min-w-[200px]">
                Revenue/Turnover (if available), (US$ Mn, 2024)
              </th>
              <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[150px]">
                Key Contact Person
              </th>
              <th className="bg-[#B0E0E6] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[220px]">
                Email Address (verified / generic)
              </th>
            </tr>
          </thead>
          <tbody>
            {sampleCustomerData.map((customer, index) => (
              <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black font-medium">{customer.companyName}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.yearEstablished}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.headquarters}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">{customer.noOfEmployees}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black text-right">{customer.revenueTurnover}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-black">{customer.keyContactPerson}</td>
                <td className="border border-gray-300 px-3 py-2 text-sm text-blue-600 hover:underline">
                  <a href={`mailto:${customer.emailAddress}`}>{customer.emailAddress}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
